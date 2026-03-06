import express from 'express';
import prisma from '../config/prisma.js';
import { requireAuth } from '../middleware/auth.js';
import { privacyShield } from '../middleware/privacyShield.js';
import { validate } from '../middleware/validate.js';
import { financialAccountSchema, transactionSchema } from '../validators/financeValidators.js';

const router = express.Router();

router.get('/', requireAuth, privacyShield, async (req, res, next) => {
  try {
    const accounts = await prisma.financialAccount.findMany({
      where: { userId: req.contextUserId },
      include: { transactions: { orderBy: { transactionDate: 'desc' }, take: 10 } },
      orderBy: { createdAt: 'desc' }
    });
    res.json(accounts);
  } catch (error) {
    next(error);
  }
});

router.post('/accounts', requireAuth, privacyShield, validate(financialAccountSchema), async (req, res, next) => {
  try {
    const account = await prisma.financialAccount.create({
      data: { userId: req.contextUserId, ...req.body }
    });
    res.status(201).json(account);
  } catch (error) {
    next(error);
  }
});

router.get('/accounts/:accountId', requireAuth, privacyShield, async (req, res, next) => {
  try {
    const account = await prisma.financialAccount.findFirst({
      where: { id: req.params.accountId, userId: req.contextUserId },
      include: { transactions: { orderBy: { transactionDate: 'desc' }, take: 25 } }
    });

    if (!account) {
      return res.status(404).json({ message: 'Account not found' });
    }

    return res.json(account);
  } catch (error) {
    return next(error);
  }
});

router.put('/accounts/:accountId', requireAuth, privacyShield, validate(financialAccountSchema), async (req, res, next) => {
  try {
    const updated = await prisma.financialAccount.updateMany({
      where: { id: req.params.accountId, userId: req.contextUserId },
      data: req.body
    });

    if (updated.count === 0) {
      return res.status(404).json({ message: 'Account not found' });
    }

    const account = await prisma.financialAccount.findUnique({ where: { id: req.params.accountId } });
    return res.json(account);
  } catch (error) {
    return next(error);
  }
});

router.delete('/accounts/:accountId', requireAuth, privacyShield, async (req, res, next) => {
  try {
    const deleted = await prisma.financialAccount.deleteMany({
      where: { id: req.params.accountId, userId: req.contextUserId }
    });

    if (deleted.count === 0) {
      return res.status(404).json({ message: 'Account not found' });
    }

    return res.status(204).send();
  } catch (error) {
    return next(error);
  }
});

router.post('/accounts/:accountId/transactions', requireAuth, privacyShield, validate(transactionSchema), async (req, res, next) => {
  try {
    const account = await prisma.financialAccount.findFirst({
      where: { id: req.params.accountId, userId: req.contextUserId }
    });

    if (!account) {
      return res.status(404).json({ message: 'Account not found' });
    }

    const transaction = await prisma.transaction.create({
      data: {
        financialAccountId: account.id,
        amount: req.body.amount,
        description: req.body.description,
        transactionDate: req.body.transactionDate
      }
    });

    await prisma.financialAccount.update({
      where: { id: account.id },
      data: { balance: { increment: req.body.amount } }
    });

    return res.status(201).json(transaction);
  } catch (error) {
    return next(error);
  }
});

router.get('/summary', requireAuth, privacyShield, async (req, res, next) => {
  try {
    const data = await prisma.financialAccount.aggregate({
      where: { userId: req.contextUserId },
      _sum: { balance: true },
      _count: { id: true }
    });

    res.json({
      totalBalance: data._sum.balance || 0,
      totalAccounts: data._count.id
    });
  } catch (error) {
    next(error);
  }
});

export default router;
