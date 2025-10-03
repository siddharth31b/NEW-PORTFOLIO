const express = require('express');
const router = express.Router();
const {
  submitContact,
  getAllContacts,
  getContactById,
  markAsRead,
  deleteContact
} = require('../controllers/contactController');

// Public routes
router.post('/', submitContact);

// Admin routes (add authentication middleware later)
router.get('/', getAllContacts);
router.get('/:id', getContactById);
router.put('/:id/read', markAsRead);
router.delete('/:id', deleteContact);

module.exports = router;
