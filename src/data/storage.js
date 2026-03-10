// In-memory data storage for NGO Donation Management System
// Using JavaScript arrays and objects as temporary storage

// Donors storage
let donors = [
  {
    id: 1,
    name: "John Doe",
    email: "john.doe@example.com",
    phone: "+1234567890",
    address: "123 Main St, City, Country",
    donationHistory: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 2,
    name: "Jane Smith",
    email: "jane.smith@example.com",
    phone: "+1234567891",
    address: "456 Oak Ave, City, Country",
    donationHistory: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
];

// Beneficiaries storage
let beneficiaries = [
  {
    id: 1,
    name: "Alice Johnson",
    email: "alice.johnson@example.com",
    phone: "+1234567892",
    address: "789 Pine Rd, City, Country",
    program: "Education Support",
    status: "Active",
    enrolledDate: new Date().toISOString(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 2,
    name: "Bob Williams",
    email: "bob.williams@example.com",
    phone: "+1234567893",
    address: "321 Elm St, City, Country",
    program: "Healthcare Support",
    status: "Active",
    enrolledDate: new Date().toISOString(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
];

// Campaigns storage
let campaigns = [
  {
    id: 1,
    title: "Education for All",
    description: "Supporting education for underprivileged children",
    goalAmount: 50000,
    currentAmount: 25000,
    status: "Active",
    startDate: new Date().toISOString(),
    endDate: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 2,
    title: "Healthcare Initiative",
    description: "Providing healthcare services to communities in need",
    goalAmount: 75000,
    currentAmount: 30000,
    status: "Active",
    startDate: new Date().toISOString(),
    endDate: new Date(Date.now() + 120 * 24 * 60 * 60 * 1000).toISOString(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
];

// Donations storage
let donations = [
  {
    id: 1,
    donorId: 1,
    campaignId: 1,
    amount: 5000,
    type: "One-time",
    status: "Completed",
    date: new Date().toISOString(),
    notes: "Education support donation",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 2,
    donorId: 2,
    campaignId: 2,
    amount: 10000,
    type: "One-time",
    status: "Completed",
    date: new Date().toISOString(),
    notes: "Healthcare initiative support",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
];

// Announcements storage
let announcements = [
  {
    id: 1,
    title: "New Campaign Launch",
    content: "We are excited to announce our new Education for All campaign!",
    category: "Campaign",
    status: "Published",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 2,
    title: "Thank You to Our Donors",
    content: "We extend our heartfelt gratitude to all our generous donors.",
    category: "General",
    status: "Published",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
];

// Counter for generating unique IDs
let counters = {
  donors: 2,
  beneficiaries: 2,
  campaigns: 2,
  donations: 2,
  announcements: 2
};

// Helper function to get next ID
const getNextId = (entity) => {
  counters[entity]++;
  return counters[entity];
};

module.exports = {
  donors,
  beneficiaries,
  campaigns,
  donations,
  announcements,
  getNextId
};

