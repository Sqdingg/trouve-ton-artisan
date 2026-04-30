const Artisan = require('../models/Artisan');
const Specialite = require('../models/Specialite');
const Categorie = require('../models/Categorie');
const { Op } = require('sequelize');


const getArtisans = async (req, res) => {
  try {
    const artisans = await Artisan.findAll({
      include: [{ model: Specialite, include: [{ model: Categorie }] }]
    });
    res.json(artisans);
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur' });
  }
};


const getArtisanById = async (req, res) => {
  try {
    const artisan = await Artisan.findByPk(req.params.id, {
      include: [{ model: Specialite, include: [{ model: Categorie }] }]
    });
    if (!artisan) return res.status(404).json({ message: 'Artisan non trouvé' });
    res.json(artisan);
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur' });
  }
};


const getArtisansTop = async (req, res) => {
  try {
    const artisans = await Artisan.findAll({
      where: { top: 1 },
      include: [{ model: Specialite, include: [{ model: Categorie }] }]
    });
    res.json(artisans);
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur' });
  }
};


const searchArtisans = async (req, res) => {
  try {
    const { q } = req.query;
    const artisans = await Artisan.findAll({
      where: { nom: { [Op.like]: `%${q}%` } },
      include: [{ model: Specialite, include: [{ model: Categorie }] }]
    });
    res.json(artisans);
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur' });
  }
};


const getArtisansByCategorie = async (req, res) => {
  try {
    const artisans = await Artisan.findAll({
      include: [{
        model: Specialite,
        where: { id_categorie: req.params.categorieId },
        include: [{ model: Categorie }]
      }]
    });
    res.json(artisans);
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur' });
  }
};


const getCategories = async (req, res) => {
  try {
    const categories = await Categorie.findAll();
    res.json(categories);
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

module.exports = {
  getArtisans,
  getArtisanById,
  getArtisansTop,
  searchArtisans,
  getArtisansByCategorie,
  getCategories,
};