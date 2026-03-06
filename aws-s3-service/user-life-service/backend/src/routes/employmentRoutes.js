import express from 'express';
import prisma from '../config/prisma.js';
import { requireAuth } from '../middleware/auth.js';
import { privacyShield } from '../middleware/privacyShield.js';
import { validate } from '../middleware/validate.js';
import { employmentEducationSchema } from '../validators/employmentValidators.js';

const router = express.Router();

router.get('/', requireAuth, privacyShield, async (req, res, next) => {
  try {
    const data = await prisma.employmentEducation.findUnique({
      where: { userId: req.contextUserId }
    });
    res.json(data);
  } catch (error) {
    next(error);
  }
});

router.post('/', requireAuth, privacyShield, validate(employmentEducationSchema), async (req, res, next) => {
  try {
    const data = await prisma.employmentEducation.upsert({
      where: { userId: req.contextUserId },
      create: { userId: req.contextUserId, ...req.body },
      update: req.body
    });
    res.status(201).json(data);
  } catch (error) {
    next(error);
  }
});

router.delete('/', requireAuth, privacyShield, async (req, res, next) => {
  try {
    await prisma.employmentEducation.deleteMany({ where: { userId: req.contextUserId } });
    res.status(204).send();
  } catch (error) {
    next(error);
  }
});

export default router;
