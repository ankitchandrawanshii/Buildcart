import { getAuth, clerkClient } from '@clerk/express';

/**
 * Require an authenticated Clerk session. Attaches user info to req.user.
 */
export async function requireAuth(req, res, next) {
  if (!process.env.CLERK_PUBLISHABLE_KEY || !process.env.CLERK_SECRET_KEY) {
    return res.status(503).json({
      success: false,
      message: 'Authentication is not configured on the server. Add CLERK_PUBLISHABLE_KEY and CLERK_SECRET_KEY environment variables.'
    });
  }

  try {
    const auth = getAuth(req);
    if (!auth || !auth.userId) {
      return res.status(401).json({
        success: false,
        message: 'Authentication required. Please sign in to continue.'
      });
    }

    let name = 'BuildKart Customer';
    let emailOrPhone = '';

    try {
      const clerkUser = await clerkClient.users.getUser(auth.userId);
      const full = `${clerkUser.firstName || ''} ${clerkUser.lastName || ''}`.trim();
      name = full || clerkUser.username || 'BuildKart Customer';
      emailOrPhone =
        clerkUser.primaryEmailAddress?.emailAddress ||
        clerkUser.primaryPhoneNumber?.phoneNumber ||
        '';
    } catch {
      // Fallback if Clerk Management API lookup is temporarily unavailable
    }

    req.user = {
      id: auth.userId,
      name,
      emailOrPhone,
      role: 'customer'
    };

    next();
  } catch (err) {
    return res.status(401).json({
      success: false,
      message: 'Session invalid or expired. Please sign in again.'
    });
  }
}

/**
 * Require req.user to have one of the allowed roles.
 */
export function requireRole(...allowedRoles) {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: 'Authentication required.'
      });
    }
    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: `Access denied. Required role: ${allowedRoles.join(' or ')}.`
      });
    }
    next();
  };
}
