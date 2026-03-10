const express = require('express');
const router = express.Router();
const {
  getAllDonations,
  getDonationById,
  createDonation,
  updateDonation,
  deleteDonation
} = require('../controllers/donationController');

// GET /api/donations - Get all donations
router.get('/', getAllDonations);

// GET /api/donations/:id - Get single donation by ID
router.get('/:id', getDonationById);

// POST /api/donations - Create new donation
router.post('/', createDonation);

// PUT /api/donations/:id - Update donation
router.put('/:id', updateDonation);

// DELETE /api/donations/:id - Delete donation
router.delete('/:id', deleteDonation);

module.exports = router;

