const Joi = require('joi');

const userRegisterSchema = Joi.object({
  name: Joi.string().min(1).max(100).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(8).required(),
  role: Joi.string().valid('user', 'admin', 'recruiter').default('user'),
});

const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required(),
});

const refreshTokenSchema = Joi.object({
  refreshToken: Joi.string().required(),
});

const deleteAuthSchema = Joi.object({
  refreshToken: Joi.string().required(),
});

const companySchema = Joi.object({
  name: Joi.string().min(1).max(150).required(),
  description: Joi.string().allow('', null).optional(),
  address: Joi.string().allow('', null).optional(),
  location: Joi.string().max(150).required(),
  website: Joi.string().allow('', null).optional(),
  industry: Joi.string().max(100).allow('', null).optional(),
});

const categorySchema = Joi.object({
  name: Joi.string().min(1).max(100).required(),
  description: Joi.string().allow('', null).optional(),
});

const jobSchema = Joi.object({
  title: Joi.string().min(1).max(200).required(),
  description: Joi.string().required(),
  requirements: Joi.string().allow('', null).optional(),
  salary_min: Joi.number().integer().min(0).allow(null).optional(),
  salary_max: Joi.number().integer().min(0).allow(null).optional(),
  location: Joi.string().max(150).allow('', null).optional(),
  job_type: Joi.string()
    .valid('full-time', 'part-time', 'freelance', 'internship', 'contract')
    .allow('', null)
    .optional(),
  status: Joi.string().valid('open', 'closed').default('open'),
  company_id: Joi.string().required(),
  category_id: Joi.string().allow('', null).optional(),
});

const jobUpdateSchema = Joi.object({
  title: Joi.string().min(1).max(200).optional(),
  description: Joi.string().optional(),
  requirements: Joi.string().allow('', null).optional(),
  salary_min: Joi.number().integer().min(0).allow(null).optional(),
  salary_max: Joi.number().integer().min(0).allow(null).optional(),
  location: Joi.string().max(150).allow('', null).optional(),
  job_type: Joi.string()
    .valid('full-time', 'part-time', 'freelance', 'internship', 'contract')
    .allow('', null)
    .optional(),
  status: Joi.string().valid('open', 'closed').optional(),
  company_id: Joi.string().optional(),
  category_id: Joi.string().allow('', null).optional(),
});

const applicationSchema = Joi.object({
  job_id: Joi.string().required(),
  cover_letter: Joi.string().allow('', null).optional(),
});

const applicationStatusSchema = Joi.object({
  status: Joi.string()
    .valid('pending', 'reviewed', 'accepted', 'rejected')
    .required(),
});

module.exports = {
  userRegisterSchema,
  loginSchema,
  refreshTokenSchema,
  deleteAuthSchema,
  companySchema,
  categorySchema,
  jobSchema,
  jobUpdateSchema,
  applicationSchema,
  applicationStatusSchema,
};