const express = require('express');
const router = express.Router();
const statsController = require('../controllers/statsController');

// Routes pour les statistiques
router.get('/top-produit', statsController.afficherTopProduit);
router.get('/total-depenses', statsController.afficherTotalDepenses);

module.exports = router;
