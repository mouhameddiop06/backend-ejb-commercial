package org.cours.backendejb.services.impl.inventory;

import jakarta.ejb.Stateless;
import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import jakarta.persistence.criteria.CriteriaBuilder;
import jakarta.persistence.criteria.CriteriaQuery;
import jakarta.persistence.criteria.Predicate;
import jakarta.persistence.criteria.Root;
import org.cours.backendejb.entities.inventory.Produit;
import org.cours.backendejb.services.interfaces.inventory.ProduitService;

import java.util.ArrayList;
import java.util.List;

@Stateless
public class ProduitServiceImpl implements ProduitService {

    @PersistenceContext(unitName = "commercePU")
    private EntityManager em;

    @Override
    public Produit create(Produit produit) {
        em.persist(produit);
        em.flush();
        return produit;
    }

    @Override
    public Produit update(Produit produit) {
        return em.merge(produit);
    }

    @Override
    public void delete(Long id) {
        Produit produit = findById(id);
        if (produit != null) {
            em.remove(produit);
        }
    }

    @Override
    public Produit findById(Long id) {
        return em.find(Produit.class, id);
    }

    @Override
    public List<Produit> findAll() {
        CriteriaBuilder cb = em.getCriteriaBuilder();
        CriteriaQuery<Produit> cq = cb.createQuery(Produit.class);
        Root<Produit> root = cq.from(Produit.class);
        cq.orderBy(cb.desc(root.get("id")));
        return em.createQuery(cq).getResultList();
    }

    @Override
    public List<Produit> findByKeyword(String keyword) {
        CriteriaBuilder cb = em.getCriteriaBuilder();
        CriteriaQuery<Produit> cq = cb.createQuery(Produit.class);
        Root<Produit> root = cq.from(Produit.class);
        
        if (keyword != null && !keyword.isEmpty()) {
            String pattern = "%" + keyword.toLowerCase() + "%";
            List<Predicate> predicates = new ArrayList<>();
            predicates.add(cb.like(cb.lower(root.get("designation")), pattern));
            predicates.add(cb.like(cb.lower(root.get("codedescription")), pattern));
            cq.where(cb.or(predicates.toArray(new Predicate[0])));
        }
        
        return em.createQuery(cq).getResultList();
    }

    @Override
    public List<Produit> findByFamille(Long idFamille) {
        CriteriaBuilder cb = em.getCriteriaBuilder();
        CriteriaQuery<Produit> cq = cb.createQuery(Produit.class);
        Root<Produit> root = cq.from(Produit.class);
        cq.where(cb.equal(root.get("famille").get("id"), idFamille));
        return em.createQuery(cq).getResultList();
    }

    @Override
    public List<Produit> findByCodeQR(String codeQR) {
        CriteriaBuilder cb = em.getCriteriaBuilder();
        CriteriaQuery<Produit> cq = cb.createQuery(Produit.class);
        Root<Produit> root = cq.from(Produit.class);
        cq.where(cb.equal(root.get("codeqr"), codeQR));
        return em.createQuery(cq).getResultList();
    }

    @Override
    public List<Produit> findActive() {
        CriteriaBuilder cb = em.getCriteriaBuilder();
        CriteriaQuery<Produit> cq = cb.createQuery(Produit.class);
        Root<Produit> root = cq.from(Produit.class);
        cq.where(cb.equal(root.get("etat"), true));
        return em.createQuery(cq).getResultList();
    }

    @Override
    public List<Produit> findInactive() {
        CriteriaBuilder cb = em.getCriteriaBuilder();
        CriteriaQuery<Produit> cq = cb.createQuery(Produit.class);
        Root<Produit> root = cq.from(Produit.class);
        cq.where(cb.equal(root.get("etat"), false));
        return em.createQuery(cq).getResultList();
    }

    @Override
    public List<Produit> findLowStock(int seuilAlert) {
        CriteriaBuilder cb = em.getCriteriaBuilder();
        CriteriaQuery<Produit> cq = cb.createQuery(Produit.class);
        Root<Produit> root = cq.from(Produit.class);
        cq.where(cb.lessThanOrEqualTo(root.get("seuilalert"), seuilAlert));
        return em.createQuery(cq).getResultList();
    }

    @Override
    public List<Produit> findPaginated(int page, int size) {
        CriteriaBuilder cb = em.getCriteriaBuilder();
        CriteriaQuery<Produit> cq = cb.createQuery(Produit.class);
        Root<Produit> root = cq.from(Produit.class);
        cq.orderBy(cb.desc(root.get("id")));
        return em.createQuery(cq)
                .setFirstResult(page * size)
                .setMaxResults(size)
                .getResultList();
    }

    @Override
    public long count() {
        CriteriaBuilder cb = em.getCriteriaBuilder();
        CriteriaQuery<Long> cq = cb.createQuery(Long.class);
        Root<Produit> root = cq.from(Produit.class);
        cq.select(cb.count(root));
        return em.createQuery(cq).getSingleResult();
    }

    @Override
    public long countByFamille(Long idFamille) {
        CriteriaBuilder cb = em.getCriteriaBuilder();
        CriteriaQuery<Long> cq = cb.createQuery(Long.class);
        Root<Produit> root = cq.from(Produit.class);
        cq.select(cb.count(root));
        cq.where(cb.equal(root.get("famille").get("id"), idFamille));
        return em.createQuery(cq).getSingleResult();
    }
}
