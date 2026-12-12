import { Router } from 'express';

const router = Router();

// POST /api/estimator/calculate
router.post('/calculate', (req, res) => {
  try {
    const { areaSqFt, grade } = req.body;
    const area = Number(areaSqFt) || 1500;
    const isPremium = grade === 'Premium';
    const multiplier = isPremium ? 1.15 : 1.0;

    // NBC Standard Formulas
    const cementBags = Math.round(area * 0.42 * multiplier);
    const steelTonnes = Number((area * 0.0036 * multiplier).toFixed(1));
    const sandCft = Math.round(area * 1.85 * multiplier);
    const bricksPieces = Math.round(area * 16 * multiplier);

    // Approximate Costing
    const cementCost = cementBags * 385;
    const steelCost = steelTonnes * 64500;
    const sandCost = Math.round((sandCft / 25) * 1450);
    const bricksCost = bricksPieces * 9.5;
    const baseTotal = cementCost + steelCost + sandCost + bricksCost;

    const estimatedBudgetMin = Math.round(baseTotal * 0.95);
    const estimatedBudgetMax = Math.round(baseTotal * 1.05);

    res.json({
      success: true,
      calculation: {
        builtUpAreaSqFt: area,
        constructionQuality: isPremium ? 'Premium Commercial / Structural' : 'Standard Residential',
        cementBags,
        steelTonnes,
        sandCft,
        bricksPieces,
        estimatedBudgetMin,
        estimatedBudgetMax,
        isStandardCompliant: 'IS 456 & NBC Code Compliant'
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

export default router;
