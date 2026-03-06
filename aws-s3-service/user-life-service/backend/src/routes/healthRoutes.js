import express from 'express';
import prisma from '../config/prisma.js';
import { requireAuth } from '../middleware/auth.js';
import { privacyShield } from '../middleware/privacyShield.js';
import { validate } from '../middleware/validate.js';
import { healthProfileSchema, medicationSchema } from '../validators/healthValidators.js';

const router = express.Router();

router.get('/', requireAuth, privacyShield, async (req, res, next) => {
  try {
    const profile = await prisma.healthProfile.findUnique({
      where: { userId: req.contextUserId },
      include: {
        medicalHistory: { include: { allergies: true, chronicConditions: true, surgeries: true } },
        vaccinationRecords: true,
        medications: true,
        biometricRecords: { orderBy: { recordedAt: 'desc' }, take: 20 }
      }
    });
    res.json(profile);
  } catch (error) {
    next(error);
  }
});

router.post('/', requireAuth, privacyShield, validate(healthProfileSchema), async (req, res, next) => {
  try {
    const health = await prisma.healthProfile.upsert({
      where: { userId: req.contextUserId },
      create: { userId: req.contextUserId, ...req.body },
      update: req.body
    });
    res.status(201).json(health);
  } catch (error) {
    next(error);
  }
});

router.put('/', requireAuth, privacyShield, validate(healthProfileSchema), async (req, res, next) => {
  try {
    const health = await prisma.healthProfile.update({
      where: { userId: req.contextUserId },
      data: req.body
    });
    res.json(health);
  } catch (error) {
    next(error);
  }
});

router.post('/medications', requireAuth, privacyShield, validate(medicationSchema), async (req, res, next) => {
  try {
    const profile = await prisma.healthProfile.upsert({
      where: { userId: req.contextUserId },
      create: { userId: req.contextUserId },
      update: {}
    });

    const medication = await prisma.medication.create({
      data: { healthProfileId: profile.id, ...req.body }
    });

    res.status(201).json(medication);
  } catch (error) {
    next(error);
  }
});

router.delete('/', requireAuth, privacyShield, async (req, res, next) => {
  try {
    await prisma.healthProfile.deleteMany({ where: { userId: req.contextUserId } });
    res.status(204).send();
  } catch (error) {
    next(error);
  }
});

export default router;
