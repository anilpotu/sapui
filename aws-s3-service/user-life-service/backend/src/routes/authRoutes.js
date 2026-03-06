import express from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import prisma from '../config/prisma.js';
import { validate } from '../middleware/validate.js';
import { loginSchema, registerSchema } from '../validators/authValidators.js';

const router = express.Router();

router.post('/register', validate(registerSchema), async (req, res, next) => {
  try {
    const { fullName, dateOfBirth, verifiedEmail, password } = req.body;
    const passwordHash = await bcrypt.hash(password, 12);

    const user = await prisma.user.create({
      data: {
        fullName,
        dateOfBirth,
        verifiedEmail,
        passwordHash,
        mfaSetting: { create: { enabled: false, method: 'TOTP_PLACEHOLDER' } },
        privacySetting: { create: {} }
      }
    });

    res.status(201).json({ id: user.id, verifiedEmail: user.verifiedEmail });
  } catch (error) {
    next(error);
  }
});

router.post('/login', validate(loginSchema), async (req, res, next) => {
  try {
    const { verifiedEmail, password } = req.body;
    const user = await prisma.user.findUnique({ where: { verifiedEmail } });

    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const passwordOk = await bcrypt.compare(password, user.passwordHash);
    if (!passwordOk) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const token = jwt.sign(
      { sub: user.id, email: user.verifiedEmail },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || '1d' }
    );

    await prisma.loginHistory.create({
      data: {
        userId: user.id,
        ipAddress: req.ip || '0.0.0.0',
        userAgent: req.headers['user-agent'] || 'unknown',
        successful: true
      }
    });

    return res.json({ token, mfa: { enabled: false, placeholder: true } });
  } catch (error) {
    return next(error);
  }
});

export default router;
