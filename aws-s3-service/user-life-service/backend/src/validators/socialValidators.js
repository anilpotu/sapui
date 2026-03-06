import Joi from 'joi';

export const socialProfileSchema = Joi.object({
  bio: Joi.string().allow(null, ''),
  profilePictureUrl: Joi.string().uri().allow(null, ''),
  interests: Joi.array().items(Joi.string()).default([]),
  followerCount: Joi.number().integer().min(0).default(0)
});

export const socialLinkSchema = Joi.object({
  provider: Joi.string().valid('GITHUB', 'LINKEDIN', 'X').required(),
  accountHandle: Joi.string().required(),
  oauthAccessTokenRef: Joi.string().allow(null, '')
});
