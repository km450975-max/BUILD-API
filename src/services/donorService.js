const { donors, getNextId } = require('../data/storage');

// Service layer for Donor operations
const donorService = {
  // Get all donors
  getAllDonors: () => {
    return donors;
  },

  // Get donor by ID
  getDonorById: (id) => {
    return donors.find(d => d.id === id);
  },

  // Create new donor
  createDonor: (donorData) => {
    const { name, email, phone, address } = donorData;

    // Check if email already exists
    const existingDonor = donors.find(d => d.email === email);
    if (existingDonor) {
      throw new Error('Donor with this email already exists');
    }

    const newDonor = {
      id: getNextId('donors'),
      name,
      email,
      phone,
      address: address || '',
      donationHistory: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    donors.push(newDonor);
    return newDonor;
  },

  // Update donor
  updateDonor: (id, donorData) => {
    const donorIndex = donors.findIndex(d => d.id === id);
    
    if (donorIndex === -1) {
      throw new Error(`Donor with ID ${id} not found`);
    }

    const donor = donors[donorIndex];
    const { name, email, phone, address } = donorData;

    // Update fields if provided
    if (name) donor.name = name;
    if (email) donor.email = email;
    if (phone) donor.phone = phone;
    if (address !== undefined) donor.address = address;
    donor.updatedAt = new Date().toISOString();

    return donor;
  },

  // Delete donor
  deleteDonor: (id) => {
    const donorIndex = donors.findIndex(d => d.id === id);
    
    if (donorIndex === -1) {
      throw new Error(`Donor with ID ${id} not found`);
    }

    return donors.splice(donorIndex, 1)[0];
  }
};

module.exports = donorService;

