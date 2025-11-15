package org.cours.backendejb.services.impl.system;

import jakarta.ejb.Stateless;
import jakarta.ejb.TransactionAttribute;
import jakarta.ejb.TransactionAttributeType;
import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import jakarta.persistence.TypedQuery;
import org.cours.backendejb.entities.system.Personne;
import org.cours.backendejb.services.interfaces.system.PersonneService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import java.util.List;
import java.util.Optional;

@Stateless
public class PersonneServiceImpl implements PersonneService {
    
    private static final Logger logger = LoggerFactory.getLogger(PersonneServiceImpl.class);
    
    @PersistenceContext(unitName = "commercePU")
    private EntityManager em;
    
    @Override
    @TransactionAttribute(TransactionAttributeType.REQUIRED)
    public Personne create(Personne personne) {
        logger.info("Creating new personne: {} {}", personne.getNom(), personne.getPrenom());
        em.persist(personne);
        em.flush();
        logger.info("Personne created with ID: {}", personne.getId());
        return personne;
    }
    
    @Override
    public Personne update(Personne personne) {
        logger.info("Updating personne: {}", personne.getId());
        return em.merge(personne);
    }
    
    @Override
    public void delete(Integer id) {
        logger.info("Deleting personne: {}", id);
        Personne personne = em.find(Personne.class, id);
        if (personne != null) {
            em.remove(personne);
        }
    }
    
    @Override
    public Optional<Personne> findById(Integer id) {
        return Optional.ofNullable(em.find(Personne.class, id));
    }
    
    @Override
    public List<Personne> findAll() {
        TypedQuery<Personne> query = em.createQuery(
            "SELECT p FROM Personne p ORDER BY p.nom, p.prenom", Personne.class);
        return query.getResultList();
    }
    
    @Override
    public Optional<Personne> findByEmail(String email) {
        TypedQuery<Personne> query = em.createQuery(
            "SELECT p FROM Personne p WHERE p.email = :email", Personne.class);
        query.setParameter("email", email);
        return query.getResultStream().findFirst();
    }
}
