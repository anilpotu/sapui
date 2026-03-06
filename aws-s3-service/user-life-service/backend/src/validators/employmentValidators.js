import Joi from 'joi';

export const employmentEducationSchema = Joi.object({
  currentEmployer: Joi.string().allow('', null),
  jobTitle: Joi.string().allow('', null),
  highestDegree: Joi.string().allow('', null)
});
