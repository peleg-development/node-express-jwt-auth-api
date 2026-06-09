import mongoose from "mongoose";
import User from "../models/User.js";


export const getallUsers = async (req, res, next) => {
  try {
    const query = {};

    if (req.query.age) {
      query.age = Number(req.query.age);
    }

    if (req.query.role) {
      query.role = { $regex: new RegExp(`^${req.query.role.trim().replace(/[.*+?^${}()|[\]\]/g, '\$&')}$`, 'i') }; 
    }

    const users = await User.find(query).select('-password');
    res.json(users);
  } catch (err) {
    next(err);
  }
};

export const getUserByIdPublic = async (req, res, next) => {
  try {
    const userId = req.params.id.trim();

    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({ message: 'Invalid user ID format' });
    }

    const user = await User.findById(userId).select('-password');

    if (!user) {
      return res.status(404).json({ message: `User with ID ${userId} not found` });
    }

    res.status(200).json(user);
  } catch (err) {
    next(err);
  }
};
