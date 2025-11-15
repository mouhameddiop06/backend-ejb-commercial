package org.cours.backendejb.services.interfaces.inventory;

import jakarta.ejb.Local;
import org.cours.backendejb.entities.inventory.Produit;

import java.util.List;

@Local
public interface ProduitService {
    
    // CRUD de base
    Produit create(Produit produit);
    Produit update(Produit produit);
    void delete(Long id);
    Produit findById(Long id);
    List<Produit> findAll();
    
    // Recherche
    List<Produit> findByKeyword(String keyword);
    List<Produit> findByFamille(Long idFamille);
    List<Produit> findByCodeQR(String codeQR);
    List<Produit> findActive();
    List<Produit> findInactive();
    List<Produit> findLowStock(int seuilAlert);
    
    // Pagination
    List<Produit> findPaginated(int page, int size);
    long count();
    long countByFamille(Long idFamille);
}
