const announcementService = require('../services/announcementService');

// Get all announcements
const getAllAnnouncements = (req, res) => {
  try {
    const announcements = announcementService.getAllAnnouncements();
    res.status(200).json({
      success: true,
      count: announcements.length,
      data: announcements
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching announcements',
      error: error.message
    });
  }
};

// Get single announcement by ID
const getAnnouncementById = (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const announcement = announcementService.getAnnouncementById(id);

    if (!announcement) {
      return res.status(404).json({
        success: false,
        message: `Announcement with ID ${id} not found`
      });
    }

    res.status(200).json({
      success: true,
      data: announcement
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching announcement',
      error: error.message
    });
  }
};

// Create new announcement
const createAnnouncement = (req, res) => {
  try {
    const { title, content, category, status } = req.body;

    // Validation
    if (!title || !content) {
      return res.status(400).json({
        success: false,
        message: 'Please provide title and content'
      });
    }

    const newAnnouncement = announcementService.createAnnouncement({ title, content, category, status });

    res.status(201).json({
      success: true,
      message: 'Announcement created successfully',
      data: newAnnouncement
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error creating announcement',
      error: error.message
    });
  }
};

// Update announcement
const updateAnnouncement = (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const updatedAnnouncement = announcementService.updateAnnouncement(id, req.body);

    res.status(200).json({
      success: true,
      message: 'Announcement updated successfully',
      data: updatedAnnouncement
    });
  } catch (error) {
    const statusCode = error.message.includes('not found') ? 404 : 500;
    res.status(statusCode).json({
      success: false,
      message: 'Error updating announcement',
      error: error.message
    });
  }
};

// Delete announcement
const deleteAnnouncement = (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const deletedAnnouncement = announcementService.deleteAnnouncement(id);

    res.status(200).json({
      success: true,
      message: 'Announcement deleted successfully',
      data: deletedAnnouncement
    });
  } catch (error) {
    const statusCode = error.message.includes('not found') ? 404 : 500;
    res.status(statusCode).json({
      success: false,
      message: 'Error deleting announcement',
      error: error.message
    });
  }
};

module.exports = {
  getAllAnnouncements,
  getAnnouncementById,
  createAnnouncement,
  updateAnnouncement,
  deleteAnnouncement
};

