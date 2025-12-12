import express from 'express';
import * as usersService from '../services/users.service.js';

const router = express.Router();

router.get('/users', async (req, res) => {
  try {
    const users = await usersService.getUsers();
    res.json(users);
  } catch (error) {
    console.error('Error fetching users:', error);
    res.status(500).json({ error: 'Failed to fetch users' });
  }
});
router.post('/users', async (req, res) => {
  const { email, password } = req.body;
  const user = await usersService.createdUsers({ email, password });

  res.status(201).json({ message: 'User created successfully' }
    { user : user }
  );
});

export default router;
