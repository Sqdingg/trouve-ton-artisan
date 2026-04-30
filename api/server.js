const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
require('dotenv').config();

const sequelize = require('./config/database');
const Artisan = require('./models/Artisan');
const Specialite = require('./models/Specialite');
const Categorie = require('./models/Categorie');
const artisanRoutes = require('./routes/artisanRoutes');

const app = express();

// Middlewares de sécurité
app.use(helmet());
app.use(cors());
app.use(express.json());

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
});
app.use(limiter);

// Associations entre les modèles
Categorie.hasMany(Specialite, { foreignKey: 'id_categorie' });
Specialite.belongsTo(Categorie, { foreignKey: 'id_categorie' });
Specialite.hasMany(Artisan, { foreignKey: 'id_specialite' });
Artisan.belongsTo(Specialite, { foreignKey: 'id_specialite' });

// Routes
app.use('/api', artisanRoutes);

// Lancement du serveur
const PORT = process.env.PORT || 3000;
sequelize.authenticate()
  .then(() => {
    console.log('Connecté à la base de données');
    app.listen(PORT, () => {
      console.log(`Serveur démarré sur le port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Erreur de connexion à la base de données :', err);
  });