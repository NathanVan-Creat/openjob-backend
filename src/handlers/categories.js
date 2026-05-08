const svc = require('../services/categoriesService');

const getCategories = async (req, res, next) => {
  try {
    const categories = await svc.getAllCategories();
    res.json({ status: 'success', data: { categories } });
  } catch (err) { next(err); }
};

const getCategory = async (req, res, next) => {
  try {
    const category = await svc.getCategoryById(req.params.id);
    res.json({ status: 'success', data: { 
      id: category.id,
      name: category.name,
      description: category.description,
    }});
  } catch (err) { next(err); }
};

const postCategory = async (req, res, next) => {
  try {
    const category = await svc.createCategory(req.body, req.user.id);
    res.status(201).json({ status: 'success', message: 'Category created', data: { 
      id: category.id,
      name: category.name,
      description: category.description,
    }});
  } catch (err) { next(err); }
};

const putCategory = async (req, res, next) => {
  try {
    const category = await svc.updateCategory(req.params.id, req.body);
    res.json({ status: 'success', message: 'Category updated', data: { 
      id: category.id,
      name: category.name,
      description: category.description,
    }});
  } catch (err) { next(err); }
};

const deleteCategory = async (req, res, next) => {
  try {
    await svc.deleteCategory(req.params.id);
    res.json({ status: 'success', message: 'Category deleted' });
  } catch (err) { next(err); }
};

module.exports = { getCategories, getCategory, postCategory, putCategory, deleteCategory };