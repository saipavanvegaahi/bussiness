const User = require('../models/User');
const bcrypt = require('bcryptjs');

exports.createOrgAdmin = async (req, res) => {
  const { name, email, password } = req.body;
  try {
    const exists = await User.findOne({ email });
    if (exists) return res.status(400).json({ msg: 'Email already exists' });

    const hashed = await bcrypt.hash(password, 10);
    const orgAdmin = new User({ name, email, password: hashed, role: 'org' });
    await orgAdmin.save();
    
    res.status(201).json({ msg: 'Org Admin created', user: orgAdmin });
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
};




exports.getOrgAdmins = async (req, res) => {
  try {
    const orgAdmins = await User.find({ role: 'org' }).select('-password');
    res.status(200).json(orgAdmins);
  } catch (err) {
    res.status(500).json({ msg: 'Server Error' });
  }
};
