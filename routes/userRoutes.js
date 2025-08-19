const express = require('express');
const router = express.Router();

const { createOrgAdmin, getOrgAdmins } = require('../controllers/userController');  // ✅ this should be correct
const auth = require('../middleware/authMiddleware'); // ✅ this should export a function
const roleCheck = require('../middleware/roleMiddleware'); // ✅ this should be a function returning middleware

// ✅ Route definitions
router.post('/org-admins', auth, roleCheck('host'), createOrgAdmin);
router.get('/org-admins', auth, roleCheck('host'), getOrgAdmins);

module.exports = router;
