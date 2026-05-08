const svc = require('../services/applicationsService');

const postApplication = async (req, res, next) => {
  try {
    const application = await svc.applyForJob(req.body, req.user.id);
    res.status(201).json({ status: 'success', message: 'Application submitted', data: { 
      id: application.id,
      user_id: application.user_id,
      job_id: application.job_id,
      status: application.status,
    }});
  } catch (err) { next(err); }
};

const getApplications = async (req, res, next) => {
  try {
    const applications = await svc.getAllApplications();
    res.json({ status: 'success', data: { applications } });
  } catch (err) { next(err); }
};

const getApplication = async (req, res, next) => {
  try {
    const application = await svc.getApplicationById(req.params.id);
    res.json({ status: 'success', data: { 
      id: application.id,
      user_id: application.user_id,
      job_id: application.job_id,
      status: application.status,
    }});
  } catch (err) { next(err); }
};

const getApplicationsByUser = async (req, res, next) => {
  try {
    const applications = await svc.getApplicationsByUser(req.params.userId);
    res.json({ status: 'success', data: { applications } });
  } catch (err) { next(err); }
};

const getApplicationsByJob = async (req, res, next) => {
  try {
    const applications = await svc.getApplicationsByJob(req.params.jobId);
    res.json({ status: 'success', data: { applications } });
  } catch (err) { next(err); }
};

const putApplication = async (req, res, next) => {
  try {
    const application = await svc.updateApplicationStatus(req.params.id, req.body, req.user.id);
    res.json({ status: 'success', message: 'Application status updated', data: { 
      id: application.id,
      status: application.status,
    }});
  } catch (err) { next(err); }
};

const deleteApplication = async (req, res, next) => {
  try {
    await svc.deleteApplication(req.params.id, req.user.id);
    res.json({ status: 'success', message: 'Application deleted' });
  } catch (err) { next(err); }
};

module.exports = { postApplication, getApplications, getApplication, getApplicationsByUser, getApplicationsByJob, putApplication, deleteApplication };