const campaignService = require('../services/campaignService');

// Get all campaigns
const getAllCampaigns = (req, res) => {
  try {
    const campaigns = campaignService.getAllCampaigns();
    res.status(200).json({
      success: true,
      count: campaigns.length,
      data: campaigns
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching campaigns',
      error: error.message
    });
  }
};

// Get single campaign by ID
const getCampaignById = (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const campaign = campaignService.getCampaignById(id);

    if (!campaign) {
      return res.status(404).json({
        success: false,
        message: `Campaign with ID ${id} not found`
      });
    }

    res.status(200).json({
      success: true,
      data: campaign
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching campaign',
      error: error.message
    });
  }
};

// Create new campaign
const createCampaign = (req, res) => {
  try {
    const { title, description, goalAmount, startDate, endDate, status } = req.body;

    // Validation
    if (!title || !description || !goalAmount) {
      return res.status(400).json({
        success: false,
        message: 'Please provide title, description, and goalAmount'
      });
    }

    const newCampaign = campaignService.createCampaign({ title, description, goalAmount, startDate, endDate, status });

    res.status(201).json({
      success: true,
      message: 'Campaign created successfully',
      data: newCampaign
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error creating campaign',
      error: error.message
    });
  }
};

// Update campaign
const updateCampaign = (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const updatedCampaign = campaignService.updateCampaign(id, req.body);

    res.status(200).json({
      success: true,
      message: 'Campaign updated successfully',
      data: updatedCampaign
    });
  } catch (error) {
    const statusCode = error.message.includes('not found') ? 404 : 500;
    res.status(statusCode).json({
      success: false,
      message: 'Error updating campaign',
      error: error.message
    });
  }
};

// Delete campaign
const deleteCampaign = (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const deletedCampaign = campaignService.deleteCampaign(id);

    res.status(200).json({
      success: true,
      message: 'Campaign deleted successfully',
      data: deletedCampaign
    });
  } catch (error) {
    const statusCode = error.message.includes('not found') ? 404 : 500;
    res.status(statusCode).json({
      success: false,
      message: 'Error deleting campaign',
      error: error.message
    });
  }
};

module.exports = {
  getAllCampaigns,
  getCampaignById,
  createCampaign,
  updateCampaign,
  deleteCampaign
};

