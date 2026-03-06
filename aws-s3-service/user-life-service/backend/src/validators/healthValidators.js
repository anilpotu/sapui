import Joi from 'joi';

export const healthProfileSchema = Joi.object({
  bloodType: Joi.string().max(5).allow(null, ''),
  heightCm: Joi.number().precision(2).min(30).max(300).allow(null),
  weightKg: Joi.number().precision(2).min(1).max(500).allow(null)
});

export const medicationSchema = Joi.object({
  name: Joi.string().required(),
  dosage: Joi.string().allow(null, ''),
  startDate: Joi.date().allow(null),
  endDate: Joi.date().allow(null),
  active: Joi.boolean().default(true)
});
