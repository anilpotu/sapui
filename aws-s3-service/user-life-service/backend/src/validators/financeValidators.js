import Joi from 'joi';

export const financialAccountSchema = Joi.object({
  bankName: Joi.string().required(),
  accountType: Joi.string().valid('CHECKING', 'SAVINGS', 'INVESTMENT').required(),
  maskedAccountNumber: Joi.string().pattern(/^\*{4,}[0-9]{2,4}$/).required(),
  balance: Joi.number().precision(2).required(),
  currency: Joi.string().length(3).uppercase().default('USD')
});

export const transactionSchema = Joi.object({
  amount: Joi.number().precision(2).required(),
  description: Joi.string().required(),
  transactionDate: Joi.date().required()
});
