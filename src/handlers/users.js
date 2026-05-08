const { registerUser, getUserById } = require('../services/usersService');

const postUser = async (req, res, next) => {
  try {
    const user = await registerUser(req.body);
    res.status(201).json({ 
      status: 'success', 
      message: 'User registered successfully', 
      data: { 
        id: user.id,
        name: user.fullname,
        email: user.email,
        role: user.role,
      } 
    });
  } catch (err) { next(err); }
};

const getUser = async (req, res, next) => {
  try {
    const user = await getUserById(req.params.id);
    res.json({ 
      status: 'success', 
      data: { 
        id: user.id,
        name: user.fullname,
        email: user.email,
        role: user.role,
      } 
    });
  } catch (err) { next(err); }
};

module.exports = { postUser, getUser };