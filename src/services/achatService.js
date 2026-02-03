const db = require('../models/db');

class AchatService {
  static validerAchat(nomProduit, prix, dateAchat) {
    const erreurs = [];
    if (!nomProduit) {
      erreurs.push("Le nom du produit est obligatoire.");
    }
    if (!prix || isNaN(prix) || parseFloat(prix) <= 0) {
      erreurs.push("Le prix doit être un nombre positif.");
    }
    if (!dateAchat) {
      erreurs.push("La date d'achat est obligatoire.");
    }
    return erreurs;
  }

  static ajouterAchat(nomProduit, prix, dateAchat, callback) {
    const prixNumerique = parseFloat(prix);
    db.run(
      'INSERT INTO ACHAT (nomProduit, prix, dateAchat) VALUES (?, ?, ?)',
      [nomProduit, prixNumerique, dateAchat],
      callback
    );
  }

  static obtenirAchats(callback) {
    db.all('SELECT * FROM ACHAT ORDER BY dateAchat DESC', [], callback);
  }
}

module.exports = AchatService;
