const { donations, campaigns, getNextId } = require('../data/storage');

// Service layer for Donation operations
const donationService = {
  // Get all donations
  getAllDonations: () => {
    return donations;
  },

  // Get donation by ID
  getDonationById: (id) => {
    return donations.find(d => d.id === id);
  },

  // Create new donation
  createDonation: (donationData) => {
    const { donorId, campaignId, amount, type, status, notes } = donationData;

    // Check if campaign exists
    const campaign = campaigns.find(c => c.id === parseInt(campaignId));
    if (!campaign) {
      throw new Error(`Campaign with ID ${campaignId} not found`);
    }

    const newDonation = {
      id: getNextId('donations'),
      donorId: parseInt(donorId),
      campaignId: parseInt(campaignId),
      amount: parseFloat(amount),
      type: type || 'One-time',
      status: status || 'Completed',
      date: new Date().toISOString(),
      notes: notes || '',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    donations.push(newDonation);

    // Update campaign current amount
    campaign.currentAmount += parseFloat(amount);
    campaign.updatedAt = new Date().toISOString();

    return newDonation;
  },

  // Update donation
  updateDonation: (id, donationData) => {
    const donationIndex = donations.findIndex(d => d.id === id);
    
    if (donationIndex === -1) {
      throw new Error(`Donation with ID ${id} not found`);
    }

    const donation = donations[donationIndex];
    const oldAmount = donation.amount;
    const oldCampaignId = donation.campaignId;
    const { donorId, campaignId, amount, type, status, notes } = donationData;

    // Update fields if provided
    if (donorId !== undefined) donation.donorId = parseInt(donorId);
    if (campaignId !== undefined) donation.campaignId = parseInt(campaignId);
    if (amount !== undefined) donation.amount = parseFloat(amount);
    if (type !== undefined) donation.type = type;
    if (status !== undefined) donation.status = status;
    if (notes !== undefined) donation.notes = notes;
    donation.updatedAt = new Date().toISOString();

    // Update campaign amounts if amount or campaign changed
    if (amount !== undefined || campaignId !== undefined) {
      // Remove old amount from old campaign
      const oldCampaign = campaigns.find(c => c.id === oldCampaignId);
      if (oldCampaign) {
        oldCampaign.currentAmount -= oldAmount;
        oldCampaign.updatedAt = new Date().toISOString();
      }

      // Add new amount to new campaign
      const newCampaignId = campaignId !== undefined ? parseInt(campaignId) : oldCampaignId;
      const newAmount = amount !== undefined ? parseFloat(amount) : oldAmount;
      const newCampaign = campaigns.find(c => c.id === newCampaignId);
      if (newCampaign) {
        newCampaign.currentAmount += newAmount;
        newCampaign.updatedAt = new Date().toISOString();
      }
    }

    return donation;
  },

  // Delete donation
  deleteDonation: (id) => {
    const donationIndex = donations.findIndex(d => d.id === id);
    
    if (donationIndex === -1) {
      throw new Error(`Donation with ID ${id} not found`);
    }

    const deletedDonation = donations[donationIndex];

    // Update campaign current amount
    const campaign = campaigns.find(c => c.id === deletedDonation.campaignId);
    if (campaign) {
      campaign.currentAmount -= deletedDonation.amount;
      campaign.updatedAt = new Date().toISOString();
    }

    donations.splice(donationIndex, 1);
    return deletedDonation;
  }
};

module.exports = donationService;

