const beneficiaryService = require('../services/beneficiaryService');

// Get all beneficiaries
const getAllBeneficiaries = (req, res) => {
  try {
    const beneficiaries = beneficiaryService.getAllBeneficiaries();
    res.status(200).json({
      success: true,
      count: beneficiaries.length,
      data: beneficiaries
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching beneficiaries',
      error: error.message
    });
  }
};

// Get single beneficiary by ID
const getBeneficiaryById = (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const beneficiary = beneficiaryService.getBeneficiaryById(id);

    if (!beneficiary) {
      return res.status(404).json({
        success: false,
        message: `Beneficiary with ID ${id} not found`
      });
    }

    res.status(200).json({
      success: true,
      data: beneficiary
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching beneficiary',
      error: error.message
    });
  }
};

// Create new beneficiary
const createBeneficiary = (req, res) => {
  try {
    const { name, email, phone, address, program, status } = req.body;

    // Validation
    if (!name || !email || !phone) {
      return res.status(400).json({
        success: false,
        message: 'Please provide name, email, and phone'
      });
    }

    const newBeneficiary = beneficiaryService.createBeneficiary({ name, email, phone, address, program, status });

    res.status(201).json({
      success: true,
      message: 'Beneficiary created successfully',
      data: newBeneficiary
    });
  } catch (error) {
    const statusCode = error.message.includes('already exists') ? 400 : 500;
    res.status(statusCode).json({
      success: false,
      message: 'Error creating beneficiary',
      error: error.message
    });
  }
};

// Update beneficiary
const updateBeneficiary = (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const updatedBeneficiary = beneficiaryService.updateBeneficiary(id, req.body);

    res.status(200).json({
      success: true,
      message: 'Beneficiary updated successfully',
      data: updatedBeneficiary
    });
  } catch (error) {
    const statusCode = error.message.includes('not found') ? 404 : 500;
    res.status(statusCode).json({
      success: false,
      message: 'Error updating beneficiary',
      error: error.message
    });
  }
};

// Delete beneficiary
const deleteBeneficiary = (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const deletedBeneficiary = beneficiaryService.deleteBeneficiary(id);

    res.status(200).json({
      success: true,
      message: 'Beneficiary deleted successfully',
      data: deletedBeneficiary
    });
  } catch (error) {
    const statusCode = error.message.includes('not found') ? 404 : 500;
    res.status(statusCode).json({
      success: false,
      message: 'Error deleting beneficiary',
      error: error.message
    });
  }
};

module.exports = {
  getAllBeneficiaries,
  getBeneficiaryById,
  createBeneficiary,
  updateBeneficiary,
  deleteBeneficiary
};

