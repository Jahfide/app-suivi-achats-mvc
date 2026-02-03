const StatsService = require('../src/services/statsService');

// Mock de la base de données pour éviter de dépendre de SQLite pendant les tests
jest.mock('../src/models/db', () => {
  return {
    all: jest.fn((query, params, callback) => {
      callback(null, [
        { nomProduit: "Pomme" },
        { nomProduit: "Poire" },
        { nomProduit: "Pomme" },
      ]);
    }),
  };
});

describe('StatsService', () => {
  describe('obtenirTopProduit', () => {
    it('devrait retourner le produit le plus acheté', (done) => {
      StatsService.obtenirTopProduit((err, topProduit) => {
        expect(err).toBeNull();
        expect(topProduit).toBe("Pomme");
        done();
      });
    });

    it('devrait retourner null si aucun achat', (done) => {
      require('../src/models/db').all.mockImplementationOnce((query, params, callback) => {
        callback(null, []);
      });

      StatsService.obtenirTopProduit((err, topProduit) => {
        expect(err).toBeNull();
        expect(topProduit).toBeNull();
        done();
      });
    });

    it('devrait gérer les erreurs de la base de données', (done) => {
      require('../src/models/db').all.mockImplementationOnce((query, params, callback) => {
        callback(new Error("Erreur de base de données"));
      });

      StatsService.obtenirTopProduit((err, topProduit) => {
        expect(err).toBeInstanceOf(Error);
        expect(topProduit).toBeUndefined();
        done();
      });
    });
  });
});
