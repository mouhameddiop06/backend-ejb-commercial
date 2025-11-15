package org.cours.backendejb.services.impl.pos;

import jakarta.ejb.Stateless;
import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import jakarta.persistence.criteria.*;
import org.cours.backendejb.entities.pos.Caisse;
import org.cours.backendejb.services.interfaces.pos.CaisseService;
import java.util.List;

@Stateless
public class CaisseServiceImpl implements CaisseService {

    @PersistenceContext(unitName = "commercePU")
    private EntityManager em;

    @Override
    public Caisse create(Caisse caisse) {
        em.persist(caisse);
        em.flush();
        return caisse;
    }

    @Override
    public Caisse update(Caisse caisse) {
        return em.merge(caisse);
    }

    @Override
    public void delete(Long id) {
        Caisse caisse = findById(id);
        if (caisse != null) em.remove(caisse);
    }

    @Override
    public Caisse findById(Long id) {
        return em.find(Caisse.class, id);
    }

    @Override
    public List<Caisse> findAll() {
        CriteriaBuilder cb = em.getCriteriaBuilder();
        CriteriaQuery<Caisse> cq = cb.createQuery(Caisse.class);
        Root<Caisse> root = cq.from(Caisse.class);
        return em.createQuery(cq).getResultList();
    }

    @Override
    public List<Caisse> findByBoutique(Long idBoutique) {
        CriteriaBuilder cb = em.getCriteriaBuilder();
        CriteriaQuery<Caisse> cq = cb.createQuery(Caisse.class);
        Root<Caisse> root = cq.from(Caisse.class);
        cq.where(cb.equal(root.get("boutique").get("id"), idBoutique));
        return em.createQuery(cq).getResultList();
    }

    @Override
    public List<Caisse> findActive() {
        CriteriaBuilder cb = em.getCriteriaBuilder();
        CriteriaQuery<Caisse> cq = cb.createQuery(Caisse.class);
        Root<Caisse> root = cq.from(Caisse.class);
        cq.where(cb.equal(root.get("etat"), true));
        return em.createQuery(cq).getResultList();
    }

    @Override
    public List<Caisse> findOuvertes() {
        CriteriaBuilder cb = em.getCriteriaBuilder();
        CriteriaQuery<Caisse> cq = cb.createQuery(Caisse.class);
        Root<Caisse> root = cq.from(Caisse.class);
        cq.where(cb.equal(root.get("statut"), "OUVERTE"));
        return em.createQuery(cq).getResultList();
    }

    @Override
    public List<Caisse> findFermees() {
        CriteriaBuilder cb = em.getCriteriaBuilder();
        CriteriaQuery<Caisse> cq = cb.createQuery(Caisse.class);
        Root<Caisse> root = cq.from(Caisse.class);
        cq.where(cb.equal(root.get("statut"), "FERMEE"));
        return em.createQuery(cq).getResultList();
    }

    @Override
    public Caisse ouvrirCaisse(Long idCaisse, Long idCompte) {
        Caisse caisse = findById(idCaisse);
        if (caisse != null) {
            caisse.setStatut("OUVERTE");
            return update(caisse);
        }
        return null;
    }

    @Override
    public Caisse fermerCaisse(Long idCaisse) {
        Caisse caisse = findById(idCaisse);
        if (caisse != null) {
            caisse.setStatut("FERMEE");
            return update(caisse);
        }
        return null;
    }

    @Override
    public List<Caisse> findPaginated(int page, int size) {
        CriteriaBuilder cb = em.getCriteriaBuilder();
        CriteriaQuery<Caisse> cq = cb.createQuery(Caisse.class);
        Root<Caisse> root = cq.from(Caisse.class);
        return em.createQuery(cq).setFirstResult(page * size).setMaxResults(size).getResultList();
    }

    @Override
    public long count() {
        CriteriaBuilder cb = em.getCriteriaBuilder();
        CriteriaQuery<Long> cq = cb.createQuery(Long.class);
        Root<Caisse> root = cq.from(Caisse.class);
        cq.select(cb.count(root));
        return em.createQuery(cq).getSingleResult();
    }
}
