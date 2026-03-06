import express from 'express';
import prisma from '../config/prisma.js';
import { requireAuth } from '../middleware/auth.js';
import { privacyShield } from '../middleware/privacyShield.js';
import { validate } from '../middleware/validate.js';
import { identitySchema } from '../validators/identityValidators.js';

const router = express.Router();

router.get('/', requireAuth, privacyShield, async (req, res, next) => {
  try {
    const identity = await prisma.user.findUnique({
      where: { id: req.contextUserId },
      include: { address: true, phones: true }
    });
    res.json(identity);
  } catch (error) {
    next(error);
  }
});

router.put('/', requireAuth, privacyShield, validate(identitySchema), async (req, res, next) => {
  try {
    const { fullName, dateOfBirth, verifiedEmail, address, phone } = req.body;

    const updated = await prisma.user.update({
      where: { id: req.contextUserId },
      data: {
        fullName,
        dateOfBirth,
        verifiedEmail,
        address: {
          upsert: {
            create: address,
            update: address
          }
        },
        phones: {
          deleteMany: {},
          create: [{ ...phone, verified: true }]
        }
      },
      include: { address: true, phones: true }
    });

    res.json(updated);
  } catch (error) {
    next(error);
  }
});

export default router;
