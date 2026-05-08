const svc = require('../services/companiesService');

const getCompanies = async (req, res, next) => {
  try {
    const companies = await svc.getAllCompanies();
    res.json({ status: 'success', data: { companies } });
  } catch (err) { next(err); }
};

const getCompany = async (req, res, next) => {
  try {
    const company = await svc.getCompanyById(req.params.id);
    res.json({ status: 'success', data: { 
      id: company.id,
      name: company.name,
      description: company.description,
      address: company.address,
      website: company.website,
      industry: company.industry,
      owner_id: company.owner_id,
    }});
  } catch (err) { next(err); }
};

const postCompany = async (req, res, next) => {
  try {
    const company = await svc.createCompany(req.body, req.user.id);
    res.status(201).json({ status: 'success', message: 'Company created', data: { 
      id: company.id,
      name: company.name,
      description: company.description,
      address: company.address,
      website: company.website,
      industry: company.industry,
    }});
  } catch (err) { next(err); }
};

const putCompany = async (req, res, next) => {
  try {
    const company = await svc.updateCompany(req.params.id, req.body, req.user.id);
    res.json({ status: 'success', message: 'Company updated', data: { 
      id: company.id,
      name: company.name,
    }});
  } catch (err) { next(err); }
};

const deleteCompany = async (req, res, next) => {
  try {
    await svc.deleteCompany(req.params.id, req.user.id);
    res.json({ status: 'success', message: 'Company deleted' });
  } catch (err) { next(err); }
};

module.exports = { getCompanies, getCompany, postCompany, putCompany, deleteCompany };