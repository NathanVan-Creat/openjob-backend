const express = require('express');
const router = express.Router();

const authenticate = require('../middlewares/authMiddleware');
const validate = require('../middlewares/validateMiddleware');
const schemas = require('../validators/schemas');

const usersHandler = require('../handlers/users');
const authHandler = require('../handlers/authentications');
const companiesHandler = require('../handlers/companies');
const categoriesHandler = require('../handlers/categories');
const jobsHandler = require('../handlers/jobs');
const applicationsHandler = require('../handlers/applications');
const bookmarksHandler = require('../handlers/bookmarks');
const documentsHandler = require('../handlers/documents');
const profileHandler = require('../handlers/profile');

//USERS
router.post('/users', validate(schemas.userRegisterSchema), usersHandler.postUser);
router.get('/users/:id', usersHandler.getUser);

//AUTHENTICATIONS
router.post('/authentications', validate(schemas.loginSchema), authHandler.postAuthentication);
router.put('/authentications', validate(schemas.refreshTokenSchema), authHandler.putAuthentication);
router.delete('/authentications', authenticate, authHandler.deleteAuthentication);

//PROFILE (protected) 
router.get('/profile', authenticate, profileHandler.getProfile);
router.get('/profile/applications', authenticate, profileHandler.getProfileApplications);
router.get('/profile/bookmarks', authenticate, profileHandler.getProfileBookmarks);

//COMPANIES
router.get('/companies', companiesHandler.getCompanies);
router.get('/companies/:id', companiesHandler.getCompany);
router.post('/companies', authenticate, validate(schemas.companySchema), companiesHandler.postCompany);
router.put('/companies/:id', authenticate, validate(schemas.companySchema), companiesHandler.putCompany);
router.delete('/companies/:id', authenticate, companiesHandler.deleteCompany);

//CATEGORIES
router.get('/categories', categoriesHandler.getCategories);
router.get('/categories/:id', categoriesHandler.getCategory);
router.post('/categories', authenticate, validate(schemas.categorySchema), categoriesHandler.postCategory);
router.put('/categories/:id', authenticate, validate(schemas.categorySchema), categoriesHandler.putCategory);
router.delete('/categories/:id', authenticate, categoriesHandler.deleteCategory);

//JOBS(specific paths before :id param)
router.get('/jobs/company/:companyId', jobsHandler.getJobsByCompany);
router.get('/jobs/category/:categoryId', jobsHandler.getJobsByCategory);
router.get('/jobs', jobsHandler.getJobs);
router.get('/jobs/:id', jobsHandler.getJob);
router.post('/jobs', authenticate, validate(schemas.jobSchema), jobsHandler.postJob);
router.put('/jobs/:id', authenticate, validate(schemas.jobUpdateSchema), jobsHandler.putJob); // ← diubah
router.delete('/jobs/:id', authenticate, jobsHandler.deleteJob);

//BOOKMARKS(job-scoped)
router.post('/jobs/:jobId/bookmark', authenticate, bookmarksHandler.postBookmark);
router.get('/jobs/:jobId/bookmark/:id', authenticate, bookmarksHandler.getBookmark);
router.delete('/jobs/:jobId/bookmark', authenticate, bookmarksHandler.deleteBookmark);
router.get('/bookmarks', authenticate, bookmarksHandler.getAllBookmarks);

//APPLICATIONS(specific paths before :id param)
router.post('/applications', authenticate, validate(schemas.applicationSchema), applicationsHandler.postApplication);
router.get('/applications', authenticate, applicationsHandler.getApplications);
router.get('/applications/user/:userId', authenticate, applicationsHandler.getApplicationsByUser);
router.get('/applications/job/:jobId', authenticate, applicationsHandler.getApplicationsByJob);
router.get('/applications/:id', authenticate, applicationsHandler.getApplication);
router.put('/applications/:id', authenticate, validate(schemas.applicationStatusSchema), applicationsHandler.putApplication);
router.delete('/applications/:id', authenticate, applicationsHandler.deleteApplication);

//DOCUMENTS
router.get('/documents', documentsHandler.getDocuments);
router.get('/documents/:id', documentsHandler.getDocument);
router.post('/documents', authenticate, ...documentsHandler.postDocument);
router.delete('/documents/:id', authenticate, documentsHandler.deleteDocument);

module.exports = router;