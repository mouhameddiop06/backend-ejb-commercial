package org.cours.backendejb.services.impl.pos;

import jakarta.ejb.Stateless;
import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import jakarta.persistence.criteria.*;
import org.cours.backendejb.entities.pos.Boutique;
import org.cours.backendejb.services.interfaces.pos.BoutiqueService;

import java.util.List;

@Stateless
public class BoutiqueServiceImpl implements BoutiqueService {

    @PersistenceContext(unitName = "commercePU")
    private EntityManager em;

    @Override
    public Boutique create(Boutique boutique) {
        em.persist(boutique);
        em.flush();
        return boutique;
    }

    @Override
    public Boutique update(Boutique boutique) {
        return em.merge(boutique);
    }

    @Override
    public void delete(Long id) {
        Boutique boutique = findById(id);
        if (boutique != null) em.remove(boutique);
    }

    @Override
    public Boutique findById(Long id) {
        return em.find(Boutique.class, id);
    }

    @Override
    public List<Boutique> findAll() {
        CriteriaBuilder cb = em.getCriteriaBuilder();
        CriteriaQuery<Boutique> cq = cb.createQuery(Boutique.class);
        Root<Boutique> root = cq.from(Boutique.class);
        return em.createQuery(cq).getResultList();
    }

    @Override
    public List<Boutique> findByKeyword(String keyword) {
        CriteriaBuilder cb = em.getCriteriaBuilder();
        CriteriaQuery<Boutique> cq = cb.createQuery(Boutique.class);
        Root<Boutique> root = cq.from(Boutique.class);
        if (keyword != null && !keyword.isEmpty()) {
            String pattern = "%" + keyword.toLowerCase() + "%";
            cq.where(cb.like(cb.lower(root.get("nom")), pattern));
        }
        return em.createQuery(cq).getResultList();
    }

    @Override
    public List<Boutique> findByAdresse(String adresse) {
        CriteriaBuilder cb = em.getCriteriaBuilder();
        CriteriaQuery<Boutique> cq = cb.createQuery(Boutique.class);
        Root<Boutique> root = cq.from(Boutique.class);
        cq.where(cb.like(cb.lower(root.get("adresse")), "%" + adresse.toLowerCase() + "%"));
        return em.createQuery(cq).getResultList();
    }

    @Override
    public List<Boutique> findActive() {
        CriteriaBuilder cb = em.getCriteriaBuilder();
        CriteriaQuery<Boutique> cq = cb.createQuery(Boutique.class);
        Root<Boutique> root = cq.from(Boutique.class);
        cq.where(cb.equal(root.get("etat"), true));
        return em.createQuery(cq).getResultList();
    }

    @Override
    public List<Boutique> findPaginated(int page, int size) {
        CriteriaBuilder cb = em.getCriteriaBuilder();
        CriteriaQuery<Boutique> cq = cb.createQuery(Boutique.class);
        Root<Boutique> root = cq.from(Boutique.class);
        return em.createQuery(cq).setFirstResult(page * size).setMaxResults(size).getResultList();
    }

    @Override
    public long count() {
        CriteriaBuilder cb = em.getCriteriaBuilder();
        CriteriaQuery<Long> cq = cb.createQuery(Long.class);
        Root<Boutique> root = cq.from(Boutique.class);
        cq.select(cb.count(root));
        return em.createQuery(cq).getSingleResult();
    }
}
