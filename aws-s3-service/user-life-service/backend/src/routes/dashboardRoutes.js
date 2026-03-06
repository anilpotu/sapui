import express from 'express';
import prisma from '../config/prisma.js';
import { requireAuth } from '../middleware/auth.js';
import { privacyShield } from '../middleware/privacyShield.js';

const router = express.Router();

router.get('/', requireAuth, privacyShield, async (req, res, next) => {
  try {
    const [financial, latestBiometric, social] = await Promise.all([
      prisma.financialAccount.aggregate({
        where: { userId: req.contextUserId },
        _sum: { balance: true }
      }),
      prisma.biometricRecord.findFirst({
        where: { healthProfile: { userId: req.contextUserId } },
        orderBy: { recordedAt: 'desc' }
      }),
      prisma.socialProfile.findUnique({ where: { userId: req.contextUserId } })
    ]);

    res.json({
      financialHealth: {
        totalBalance: financial._sum.balance || 0
      },
      physicalHealth: {
        latestVitals: latestBiometric || null
      },
      socialReach: {
        followerCount: social?.followerCount || 0
      }
    });
  } catch (error) {
    next(error);
  }
});

export default router;
