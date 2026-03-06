export const validate = (schema, key = 'body') => (req, res, next) => {
  const { error, value } = schema.validate(req[key], {
    abortEarly: false,
    stripUnknown: true
  });

  if (error) {
    return res.status(400).json({
      message: 'Validation failed',
      details: error.details.map((d) => d.message)
    });
  }

  req[key] = value;
  return next();
};
