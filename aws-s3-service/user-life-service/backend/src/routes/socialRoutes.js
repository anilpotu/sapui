import express from 'express';
import prisma from '../config/prisma.js';
import { requireAuth } from '../middleware/auth.js';
import { privacyShield } from '../middleware/privacyShield.js';
import { validate } from '../middleware/validate.js';
import { socialProfileSchema, socialLinkSchema } from '../validators/socialValidators.js';

const router = express.Router();

router.get('/', requireAuth, privacyShield, async (req, res, next) => {
  try {
    const profile = await prisma.socialProfile.findUnique({
      where: { userId: req.contextUserId },
      include: { linkedAccounts: true }
    });
    res.json(profile);
  } catch (error) {
    next(error);
  }
});

router.post('/', requireAuth, privacyShield, validate(socialProfileSchema), async (req, res, next) => {
  try {
    const profile = await prisma.socialProfile.upsert({
      where: { userId: req.contextUserId },
      create: { userId: req.contextUserId, ...req.body },
      update: req.body
    });
    res.status(201).json(profile);
  } catch (error) {
    next(error);
  }
});

router.put('/', requireAuth, privacyShield, validate(socialProfileSchema), async (req, res, next) => {
  try {
    const profile = await prisma.socialProfile.update({
      where: { userId: req.contextUserId },
      data: req.body
    });
    res.json(profile);
  } catch (error) {
    next(error);
  }
});

router.post('/links', requireAuth, privacyShield, validate(socialLinkSchema), async (req, res, next) => {
  try {
    const profile = await prisma.socialProfile.upsert({
      where: { userId: req.contextUserId },
      create: { userId: req.contextUserId },
      update: {}
    });

    const link = await prisma.socialLinkedAccount.upsert({
      where: {
        socialProfileId_provider: {
          socialProfileId: profile.id,
          provider: req.body.provider
        }
      },
      create: {
        socialProfileId: profile.id,
        provider: req.body.provider,
        accountHandle: req.body.accountHandle,
        oauthAccessTokenRef: req.body.oauthAccessTokenRef
      },
      update: {
        accountHandle: req.body.accountHandle,
        oauthAccessTokenRef: req.body.oauthAccessTokenRef
      }
    });

    res.status(201).json(link);
  } catch (error) {
    next(error);
  }
});

router.delete('/', requireAuth, privacyShield, async (req, res, next) => {
  try {
    await prisma.socialProfile.deleteMany({ where: { userId: req.contextUserId } });
    res.status(204).send();
  } catch (error) {
    next(error);
  }
});

export default router;
