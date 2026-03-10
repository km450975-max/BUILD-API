const donationService = require('../services/donationService');

// Get all donations
const getAllDonations = (req, res) => {
  try {
    const donations = donationService.getAllDonations();
    res.status(200).json({
      success: true,
      count: donations.length,
      data: donations
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching donations',
      error: error.message
    });
  }
};

// Get single donation by ID
const getDonationById = (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const donation = donationService.getDonationById(id);

    if (!donation) {
      return res.status(404).json({
        success: false,
        message: `Donation with ID ${id} not found`
      });
    }

    res.status(200).json({
      success: true,
      data: donation
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching donation',
      error: error.message
    });
  }
};

// Create new donation
const createDonation = (req, res) => {
  try {
    const { donorId, campaignId, amount, type, status, notes } = req.body;

    // Validation
    if (!donorId || !campaignId || !amount) {
      return res.status(400).json({
        success: false,
        message: 'Please provide donorId, campaignId, and amount'
      });
    }

    const newDonation = donationService.createDonation({ donorId, campaignId, amount, type, status, notes });

    res.status(201).json({
      success: true,
      message: 'Donation created successfully',
      data: newDonation
    });
  } catch (error) {
    const statusCode = error.message.includes('not found') ? 404 : 400;
    res.status(statusCode).json({
      success: false,
      message: 'Error creating donation',
      error: error.message
    });
  }
};

// Update donation
const updateDonation = (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const updatedDonation = donationService.updateDonation(id, req.body);

    res.status(200).json({
      success: true,
      message: 'Donation updated successfully',
      data: updatedDonation
    });
  } catch (error) {
    const statusCode = error.message.includes('not found') ? 404 : 500;
    res.status(statusCode).json({
      success: false,
      message: 'Error updating donation',
      error: error.message
    });
  }
};

// Delete donation
const deleteDonation = (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const deletedDonation = donationService.deleteDonation(id);

    res.status(200).json({
      success: true,
      message: 'Donation deleted successfully',
      data: deletedDonation
    });
  } catch (error) {
    const statusCode = error.message.includes('not found') ? 404 : 500;
    res.status(statusCode).json({
      success: false,
      message: 'Error deleting donation',
      error: error.message
    });
  }
};

module.exports = {
  getAllDonations,
  getDonationById,
  createDonation,
  updateDonation,
  deleteDonation
};

