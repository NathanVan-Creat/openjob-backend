const validate = (schema) => (req, res, next) => {
  const { error, value } = schema.validate(req.body, { abortEarly: false, stripUnknown: true });

  if (error) {
    const messages = error.details.map((d) => d.message.replace(/['"]/g, '')).join(', ');
    return res.status(400).json({ status: 'failed', message: messages });
  }

  req.body = value;
  next();
};

module.exports = validate;
