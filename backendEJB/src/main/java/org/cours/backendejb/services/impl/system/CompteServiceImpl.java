package org.cours.backendejb.services.impl.system;

import jakarta.ejb.Stateless;
import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import jakarta.persistence.TypedQuery;
import org.cours.backendejb.entities.system.Compte;
import org.cours.backendejb.services.interfaces.system.CompteService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import java.util.List;
import java.util.Optional;

@Stateless
public class CompteServiceImpl implements CompteService {
    
    private static final Logger logger = LoggerFactory.getLogger(CompteServiceImpl.class);
    
    @PersistenceContext(unitName = "commercePU")
    private EntityManager em;
    
    @Override
    public Compte create(Compte compte) {
        logger.info("Creating new compte: {}", compte.getIdentifiant());
        em.persist(compte);
        return compte;
    }
    
    @Override
    public Compte update(Compte compte) {
        logger.info("Updating compte: {}", compte.getId());
        Compte existing = em.find(Compte.class, compte.getId());
        if (existing == null) {
            throw new RuntimeException("Compte not found with id: " + compte.getId());
        }
        
        // Update only mutable fields
        existing.setIdentifiant(compte.getIdentifiant());
        existing.setMotdepasse(compte.getMotdepasse());
        existing.setDatecreation(compte.getDatecreation());
        existing.setEtat(compte.getEtat());
        
        // Update relations by loading them from DB
        if (compte.getPersonne() != null && compte.getPersonne().getId() != null) {
            existing.setPersonne(em.getReference(org.cours.backendejb.entities.system.Personne.class, compte.getPersonne().getId()));
        }
        if (compte.getRole() != null && compte.getRole().getId() != null) {
            existing.setRole(em.getReference(org.cours.backendejb.entities.system.Role.class, compte.getRole().getId()));
        }
        
        return existing;
    }
    
    @Override
    public void delete(Integer id) {
        logger.info("Deleting compte: {}", id);
        Compte compte = em.find(Compte.class, id);
        if (compte != null) {
            em.remove(compte);
        }
    }
    
    @Override
    public Optional<Compte> findById(Integer id) {
        return Optional.ofNullable(em.find(Compte.class, id));
    }
    
    @Override
    public List<Compte> findAll() {
        TypedQuery<Compte> query = em.createQuery(
            "SELECT c FROM Compte c ORDER BY c.identifiant", Compte.class);
        return query.getResultList();
    }
    
    @Override
    public Optional<Compte> findByIdentifiant(String identifiant) {
        TypedQuery<Compte> query = em.createQuery(
            "SELECT c FROM Compte c WHERE c.identifiant = :identifiant", Compte.class);
        query.setParameter("identifiant", identifiant);
        return query.getResultStream().findFirst();
    }
    
    @Override
    public Optional<Compte> findByPersonneId(Integer personneId) {
        TypedQuery<Compte> query = em.createQuery(
            "SELECT c FROM Compte c WHERE c.personne.id = :personneId", Compte.class);
        query.setParameter("personneId", personneId);
        return query.getResultStream().findFirst();
    }
}
