const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const {
  getArtisans,
  getArtisanById,
  getArtisansTop,
  searchArtisans,
  getArtisansByCategorie,
  getCategories,
} = require('../controllers/artisanController');

// Toutes les routes sont protégées par la clé API
router.get('/artisans', auth, getArtisans);
router.get('/artisans/top', auth, getArtisansTop);
router.get('/artisans/search', auth, searchArtisans);
router.get('/artisans/:id', auth, getArtisanById);
router.get('/categories', auth, getCategories);
router.get('/categories/:categorieId/artisans', auth, getArtisansByCategorie);

module.exports = router;