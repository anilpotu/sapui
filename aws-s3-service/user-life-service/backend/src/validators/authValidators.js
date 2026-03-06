import Joi from 'joi';

export const registerSchema = Joi.object({
  fullName: Joi.string().min(3).max(120).required(),
  dateOfBirth: Joi.date().required(),
  verifiedEmail: Joi.string().email().required(),
  password: Joi.string().min(8).max(72).required()
});

export const loginSchema = Joi.object({
  verifiedEmail: Joi.string().email().required(),
  password: Joi.string().required(),
  mfaCode: Joi.string().optional()
});
