const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');
const achatRoutes = require('./routes/achatRoutes');
const statsRoutes = require('./routes/statsRoutes');

const app = express();

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, '../public')));

// Configuration du moteur de vue (EJS)
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

// Route principale
app.get('/', (req, res) => {
  res.render('index');
});

// Routes supplémentaires
app.use('/', achatRoutes);
app.use('/', statsRoutes);

// Démarrer le serveur
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Serveur démarré sur http://localhost:${PORT}`);
});
