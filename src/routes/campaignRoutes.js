const express = require('express');
const router = express.Router();
const {
  getAllCampaigns,
  getCampaignById,
  createCampaign,
  updateCampaign,
  deleteCampaign
} = require('../controllers/campaignController');

// GET /api/campaigns - Get all campaigns
router.get('/', getAllCampaigns);

// GET /api/campaigns/:id - Get single campaign by ID
router.get('/:id', getCampaignById);

// POST /api/campaigns - Create new campaign
router.post('/', createCampaign);

// PUT /api/campaigns/:id - Update campaign
router.put('/:id', updateCampaign);

// DELETE /api/campaigns/:id - Delete campaign
router.delete('/:id', deleteCampaign);

module.exports = router;

