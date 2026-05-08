const svc = require('../services/jobsService');

const getJobs = async (req, res, next) => {
  try {
    const jobs = await svc.getAllJobs(req.query);
    res.json({ status: 'success', data: { jobs } });
  } catch (err) { next(err); }
};

const getJob = async (req, res, next) => {
  try {
    const job = await svc.getJobById(req.params.id);
    res.json({ status: 'success', data: { 
      id: job.id,
      title: job.title,
      description: job.description,
      requirements: job.requirements,
      salary_min: job.salary_min,
      salary_max: job.salary_max,
      location: job.location,
      job_type: job.job_type,
      status: job.status,
      company_id: job.company_id,
      category_id: job.category_id,
    }});
  } catch (err) { next(err); }
};


const getJobsByCompany = async (req, res, next) => {
  try {
    const jobs = await svc.getJobsByCompany(req.params.companyId);
    res.json({ status: 'success', data: { jobs } });
  } catch (err) { next(err); }
};

const getJobsByCategory = async (req, res, next) => {
  try {
    const jobs = await svc.getJobsByCategory(req.params.categoryId);
    res.json({ status: 'success', data: { jobs } });
  } catch (err) { next(err); }
};

const postJob = async (req, res, next) => {
  try {
    const job = await svc.createJob(req.body, req.user.id);
    res.status(201).json({ status: 'success', message: 'Job created', data: { 
      id: job.id,
      title: job.title,
      description: job.description,
      company_id: job.company_id,
      category_id: job.category_id,
    }});
  } catch (err) { next(err); }
};

const putJob = async (req, res, next) => {
  try {
    const job = await svc.updateJob(req.params.id, req.body, req.user.id);
    res.json({ status: 'success', message: 'Job updated', data: { job } });
  } catch (err) { next(err); }
};

const deleteJob = async (req, res, next) => {
  try {
    await svc.deleteJob(req.params.id, req.user.id);
    res.json({ status: 'success', message: 'Job deleted' });
  } catch (err) { next(err); }
};

module.exports = { getJobs, getJob, getJobsByCompany, getJobsByCategory, postJob, putJob, deleteJob };
