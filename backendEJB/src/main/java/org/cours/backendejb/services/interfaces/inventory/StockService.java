package org.cours.backendejb.services.interfaces.inventory;

import jakarta.ejb.Local;
import org.cours.backendejb.entities.inventory.Stock;

import java.util.List;

@Local
public interface StockService {
    
    // CRUD de base
    Stock create(Stock stock);
    Stock update(Stock stock);
    void delete(Long id);
    Stock findById(Long id);
    List<Stock> findAll();
    
    // Recherche
    List<Stock> findByProduit(Long idProduit);
    List<Stock> findLowStock(int seuil);
    List<Stock> findByBoutique(Long idBoutique);
    
    // Mouvements de stock
    Stock ajouterStock(Long idStock, int quantite);
    Stock retirerStock(Long idStock, int quantite);
    
    // Pagination
    List<Stock> findPaginated(int page, int size);
    long count();
}
