const AppError = require('../utils/AppError');

const validate = (schema, source = 'body') => (req, res, next) => {
  const result = schema.safeParse(req[source]);
  if (!result.success) {
    const details = result.error.issues.map((issue) => ({
      field: issue.path.join('.'),
      message: issue.message,
    }));
    const firstMessage = details[0]?.message || 'Validation failed';
    return next(new AppError(firstMessage, 400, details));
  }
  req[source] = result.data;
  next();
};

module.exports = validate;
