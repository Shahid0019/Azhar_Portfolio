const express = require('express');
const router = express.Router();
const contactController = require('../controllers/contactController');
const authMiddleware = require('../middleware/auth');

// Public route for form submission
router.post('/', contactController.submitContact);

// Admin routes
router.get('/', authMiddleware, contactController.getAllSubmissions);
router.get('/:id', authMiddleware, contactController.getSubmissionById);
router.put('/:id', authMiddleware, contactController.updateSubmissionStatus);
router.delete('/:id', authMiddleware, contactController.deleteSubmission);

module.exports = router;
