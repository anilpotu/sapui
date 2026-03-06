import Joi from 'joi';

export const identitySchema = Joi.object({
  fullName: Joi.string().min(3).max(120).required(),
  dateOfBirth: Joi.date().required(),
  verifiedEmail: Joi.string().email().required(),
  address: Joi.object({
    line1: Joi.string().required(),
    line2: Joi.string().allow('', null),
    city: Joi.string().required(),
    state: Joi.string().required(),
    postalCode: Joi.string().required(),
    country: Joi.string().required()
  }).required(),
  phone: Joi.object({
    number: Joi.string().pattern(/^\+?[0-9]{10,15}$/).required(),
    isPrimary: Joi.boolean().default(true)
  }).required()
});
