const { beneficiaries, getNextId } = require('../data/storage');

// Service layer for Beneficiary operations
const beneficiaryService = {
  // Get all beneficiaries
  getAllBeneficiaries: () => {
    return beneficiaries;
  },

  // Get beneficiary by ID
  getBeneficiaryById: (id) => {
    return beneficiaries.find(b => b.id === id);
  },

  // Create new beneficiary
  createBeneficiary: (beneficiaryData) => {
    const { name, email, phone, address, program, status } = beneficiaryData;

    // Check if email already exists
    const existingBeneficiary = beneficiaries.find(b => b.email === email);
    if (existingBeneficiary) {
      throw new Error('Beneficiary with this email already exists');
    }

    const newBeneficiary = {
      id: getNextId('beneficiaries'),
      name,
      email,
      phone,
      address: address || '',
      program: program || '',
      status: status || 'Active',
      enrolledDate: new Date().toISOString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    beneficiaries.push(newBeneficiary);
    return newBeneficiary;
  },

  // Update beneficiary
  updateBeneficiary: (id, beneficiaryData) => {
    const beneficiaryIndex = beneficiaries.findIndex(b => b.id === id);
    
    if (beneficiaryIndex === -1) {
      throw new Error(`Beneficiary with ID ${id} not found`);
    }

    const beneficiary = beneficiaries[beneficiaryIndex];
    const { name, email, phone, address, program, status } = beneficiaryData;

    // Update fields if provided
    if (name) beneficiary.name = name;
    if (email) beneficiary.email = email;
    if (phone) beneficiary.phone = phone;
    if (address !== undefined) beneficiary.address = address;
    if (program !== undefined) beneficiary.program = program;
    if (status !== undefined) beneficiary.status = status;
    beneficiary.updatedAt = new Date().toISOString();

    return beneficiary;
  },

  // Delete beneficiary
  deleteBeneficiary: (id) => {
    const beneficiaryIndex = beneficiaries.findIndex(b => b.id === id);
    
    if (beneficiaryIndex === -1) {
      throw new Error(`Beneficiary with ID ${id} not found`);
    }

    return beneficiaries.splice(beneficiaryIndex, 1)[0];
  }
};

module.exports = beneficiaryService;

