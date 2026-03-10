const { announcements, getNextId } = require('../data/storage');

// Service layer for Announcement operations
const announcementService = {
  // Get all announcements
  getAllAnnouncements: () => {
    return announcements;
  },

  // Get announcement by ID
  getAnnouncementById: (id) => {
    return announcements.find(a => a.id === id);
  },

  // Create new announcement
  createAnnouncement: (announcementData) => {
    const { title, content, category, status } = announcementData;

    const newAnnouncement = {
      id: getNextId('announcements'),
      title,
      content,
      category: category || 'General',
      status: status || 'Published',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    announcements.push(newAnnouncement);
    return newAnnouncement;
  },

  // Update announcement
  updateAnnouncement: (id, announcementData) => {
    const announcementIndex = announcements.findIndex(a => a.id === id);
    
    if (announcementIndex === -1) {
      throw new Error(`Announcement with ID ${id} not found`);
    }

    const announcement = announcements[announcementIndex];
    const { title, content, category, status } = announcementData;

    // Update fields if provided
    if (title) announcement.title = title;
    if (content) announcement.content = content;
    if (category !== undefined) announcement.category = category;
    if (status !== undefined) announcement.status = status;
    announcement.updatedAt = new Date().toISOString();

    return announcement;
  },

  // Delete announcement
  deleteAnnouncement: (id) => {
    const announcementIndex = announcements.findIndex(a => a.id === id);
    
    if (announcementIndex === -1) {
      throw new Error(`Announcement with ID ${id} not found`);
    }

    return announcements.splice(announcementIndex, 1)[0];
  }
};

module.exports = announcementService;

