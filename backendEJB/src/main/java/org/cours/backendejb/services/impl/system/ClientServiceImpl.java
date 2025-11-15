package org.cours.backendejb.services.impl.system;

import jakarta.ejb.Stateless;
import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import jakarta.persistence.TypedQuery;
import org.cours.backendejb.entities.system.Client;
import org.cours.backendejb.entities.system.ClientId;
import org.cours.backendejb.services.interfaces.system.ClientService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import java.util.List;
import java.util.Optional;

@Stateless
public class ClientServiceImpl implements ClientService {
    
    private static final Logger logger = LoggerFactory.getLogger(ClientServiceImpl.class);
    
    @PersistenceContext(unitName = "commercePU")
    private EntityManager em;
    
    @Override
    public Client create(Client client) {
        logger.info("Creating new client: {}", client.getMatricule());
        
        // Generate idclient from sequence if not set
        if (client.getId() == null || client.getId().getIdclient() == null) {
            ClientId id = client.getId() != null ? client.getId() : new ClientId();
            
            // Set idpersonne from personne if available
            if (client.getPersonne() != null && client.getPersonne().getId() != null) {
                id.setIdpersonne(client.getPersonne().getId());
            }
            
            // Get next sequence value from PostgreSQL
            Long nextId = (Long) em.createNativeQuery("SELECT nextval('client_idclient_seq')").getSingleResult();
            id.setIdclient(nextId.intValue());
            
            client.setId(id);
            logger.info("Generated idclient: {} for idpersonne: {}", nextId, id.getIdpersonne());
        }
        
        // Load personne from DB to avoid cascade issues
        if (client.getPersonne() != null && client.getPersonne().getId() != null) {
            client.setPersonne(em.getReference(org.cours.backendejb.entities.system.Personne.class, client.getPersonne().getId()));
        }
        
        em.persist(client);
        return client;
    }
    
    @Override
    public Client update(Client client) {
        logger.info("Updating client: {}", client.getId());
        
        // Find existing client by idpersonne
        TypedQuery<Client> query = em.createQuery(
            "SELECT c FROM Client c WHERE c.id.idpersonne = :idpersonne", Client.class);
        query.setParameter("idpersonne", client.getId().getIdpersonne());
        Client existing = query.getResultStream().findFirst()
            .orElseThrow(() -> new RuntimeException("Client not found with idpersonne: " + client.getId().getIdpersonne()));
        
        // Update only mutable fields
        existing.setMatricule(client.getMatricule());
        
        // Update personne relation by loading from DB
        if (client.getPersonne() != null && client.getPersonne().getId() != null) {
            existing.setPersonne(em.getReference(org.cours.backendejb.entities.system.Personne.class, client.getPersonne().getId()));
        }
        
        return existing;
    }
    
    @Override
    public void delete(Integer id) {
        logger.info("Deleting client with idpersonne: {}", id);
        // For Client with composite key, we need to find by idpersonne through JPQL
        TypedQuery<Client> query = em.createQuery(
            "SELECT c FROM Client c WHERE c.id.idpersonne = :idpersonne", Client.class);
        query.setParameter("idpersonne", id);
        query.getResultStream().findFirst().ifPresent(em::remove);
    }
    
    @Override
    public Optional<Client> findById(Integer id) {
        // For Client with composite key, we search by idpersonne
        TypedQuery<Client> query = em.createQuery(
            "SELECT c FROM Client c WHERE c.id.idpersonne = :idpersonne", Client.class);
        query.setParameter("idpersonne", id);
        return query.getResultStream().findFirst();
    }
    
    @Override
    public List<Client> findAll() {
        TypedQuery<Client> query = em.createQuery(
            "SELECT c FROM Client c ORDER BY c.personne.nom, c.personne.prenom", Client.class);
        return query.getResultList();
    }
    
    @Override
    public Optional<Client> findByMatricule(String matricule) {
        TypedQuery<Client> query = em.createQuery(
            "SELECT c FROM Client c WHERE c.matricule = :matricule", Client.class);
        query.setParameter("matricule", matricule);
        return query.getResultStream().findFirst();
    }
    
    @Override
    public Optional<Client> findByPersonneId(Integer personneId) {
        TypedQuery<Client> query = em.createQuery(
            "SELECT c FROM Client c WHERE c.personne.id = :personneId", Client.class);
        query.setParameter("personneId", personneId);
        return query.getResultStream().findFirst();
    }
}
