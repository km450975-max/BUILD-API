const { campaigns, getNextId } = require('../data/storage');

// Service layer for Campaign operations
const campaignService = {
  // Get all campaigns
  getAllCampaigns: () => {
    return campaigns;
  },

  // Get campaign by ID
  getCampaignById: (id) => {
    return campaigns.find(c => c.id === id);
  },

  // Create new campaign
  createCampaign: (campaignData) => {
    const { title, description, goalAmount, startDate, endDate, status } = campaignData;

    const newCampaign = {
      id: getNextId('campaigns'),
      title,
      description,
      goalAmount: parseFloat(goalAmount),
      currentAmount: 0,
      status: status || 'Active',
      startDate: startDate || new Date().toISOString(),
      endDate: endDate || new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    campaigns.push(newCampaign);
    return newCampaign;
  },

  // Update campaign
  updateCampaign: (id, campaignData) => {
    const campaignIndex = campaigns.findIndex(c => c.id === id);
    
    if (campaignIndex === -1) {
      throw new Error(`Campaign with ID ${id} not found`);
    }

    const campaign = campaigns[campaignIndex];
    const { title, description, goalAmount, currentAmount, startDate, endDate, status } = campaignData;

    // Update fields if provided
    if (title) campaign.title = title;
    if (description) campaign.description = description;
    if (goalAmount !== undefined) campaign.goalAmount = parseFloat(goalAmount);
    if (currentAmount !== undefined) campaign.currentAmount = parseFloat(currentAmount);
    if (startDate) campaign.startDate = startDate;
    if (endDate) campaign.endDate = endDate;
    if (status !== undefined) campaign.status = status;
    campaign.updatedAt = new Date().toISOString();

    return campaign;
  },

  // Delete campaign
  deleteCampaign: (id) => {
    const campaignIndex = campaigns.findIndex(c => c.id === id);
    
    if (campaignIndex === -1) {
      throw new Error(`Campaign with ID ${id} not found`);
    }

    return campaigns.splice(campaignIndex, 1)[0];
  }
};

module.exports = campaignService;

