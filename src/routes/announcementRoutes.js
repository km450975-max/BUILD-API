const express = require('express');
const router = express.Router();
const {
  getAllAnnouncements,
  getAnnouncementById,
  createAnnouncement,
  updateAnnouncement,
  deleteAnnouncement
} = require('../controllers/announcementController');

// GET /api/announcements - Get all announcements
router.get('/', getAllAnnouncements);

// GET /api/announcements/:id - Get single announcement by ID
router.get('/:id', getAnnouncementById);

// POST /api/announcements - Create new announcement
router.post('/', createAnnouncement);

// PUT /api/announcements/:id - Update announcement
router.put('/:id', updateAnnouncement);

// DELETE /api/announcements/:id - Delete announcement
router.delete('/:id', deleteAnnouncement);

module.exports = router;

