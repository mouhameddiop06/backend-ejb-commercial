package org.cours.backendejb.entities.pos;

import jakarta.persistence.*;

import java.time.LocalDate;

@Entity
@Table(name = "caisse")
public class Caisse {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "idcaisse", nullable = false)
    private Integer id;

    @Column(name = "dateouverture")
    private LocalDate dateouverture;

    @Column(name = "datefermeture")
    private LocalDate datefermeture;

    @Column(name = "statut", length = 254)
    private String statut;

    public Integer getId() {
        return id;
    }

    public void setId(Integer id) {
        this.id = id;
    }

    public LocalDate getDateouverture() {
        return dateouverture;
    }

    public void setDateouverture(LocalDate dateouverture) {
        this.dateouverture = dateouverture;
    }

    public LocalDate getDatefermeture() {
        return datefermeture;
    }

    public void setDatefermeture(LocalDate datefermeture) {
        this.datefermeture = datefermeture;
    }

    public String getStatut() {
        return statut;
    }

    public void setStatut(String statut) {
        this.statut = statut;
    }

}