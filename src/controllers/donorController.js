const donorService = require('../services/donorService');

// Get all donors
const getAllDonors = (req, res) => {
  try {
    const donors = donorService.getAllDonors();
    res.status(200).json({
      success: true,
      count: donors.length,
      data: donors
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching donors',
      error: error.message
    });
  }
};

// Get single donor by ID
const getDonorById = (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const donor = donorService.getDonorById(id);

    if (!donor) {
      return res.status(404).json({
        success: false,
        message: `Donor with ID ${id} not found`
      });
    }

    res.status(200).json({
      success: true,
      data: donor
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching donor',
      error: error.message
    });
  }
};

// Create new donor
const createDonor = (req, res) => {
  try {
    const { name, email, phone, address } = req.body;

    // Validation
    if (!name || !email || !phone) {
      return res.status(400).json({
        success: false,
        message: 'Please provide name, email, and phone'
      });
    }

    const newDonor = donorService.createDonor({ name, email, phone, address });

    res.status(201).json({
      success: true,
      message: 'Donor created successfully',
      data: newDonor
    });
  } catch (error) {
    const statusCode = error.message.includes('already exists') ? 400 : 500;
    res.status(statusCode).json({
      success: false,
      message: 'Error creating donor',
      error: error.message
    });
  }
};

// Update donor
const updateDonor = (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const updatedDonor = donorService.updateDonor(id, req.body);

    res.status(200).json({
      success: true,
      message: 'Donor updated successfully',
      data: updatedDonor
    });
  } catch (error) {
    const statusCode = error.message.includes('not found') ? 404 : 500;
    res.status(statusCode).json({
      success: false,
      message: 'Error updating donor',
      error: error.message
    });
  }
};

// Delete donor
const deleteDonor = (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const deletedDonor = donorService.deleteDonor(id);

    res.status(200).json({
      success: true,
      message: 'Donor deleted successfully',
      data: deletedDonor
    });
  } catch (error) {
    const statusCode = error.message.includes('not found') ? 404 : 500;
    res.status(statusCode).json({
      success: false,
      message: 'Error deleting donor',
      error: error.message
    });
  }
};

module.exports = {
  getAllDonors,
  getDonorById,
  createDonor,
  updateDonor,
  deleteDonor
};

