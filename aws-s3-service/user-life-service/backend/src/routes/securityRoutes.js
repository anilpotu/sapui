import express from 'express';
import prisma from '../config/prisma.js';
import { requireAuth } from '../middleware/auth.js';
import { privacyShield } from '../middleware/privacyShield.js';

const router = express.Router();

router.get('/login-history', requireAuth, privacyShield, async (req, res, next) => {
  try {
    const rows = await prisma.loginHistory.findMany({
      where: { userId: req.contextUserId },
      orderBy: { loggedInAt: 'desc' },
      take: 30
    });
    res.json(rows);
  } catch (error) {
    next(error);
  }
});

router.get('/privacy-settings', requireAuth, privacyShield, async (req, res, next) => {
  try {
    const settings = await prisma.privacySetting.findUnique({ where: { userId: req.contextUserId } });
    res.json(settings);
  } catch (error) {
    next(error);
  }
});

router.put('/privacy-settings', requireAuth, privacyShield, async (req, res, next) => {
  try {
    const settings = await prisma.privacySetting.upsert({
      where: { userId: req.contextUserId },
      create: { userId: req.contextUserId, ...req.body },
      update: req.body
    });
    res.json(settings);
  } catch (error) {
    next(error);
  }
});

export default router;
