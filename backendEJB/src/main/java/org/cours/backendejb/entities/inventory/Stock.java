package org.cours.backendejb.entities.inventory;

import jakarta.persistence.*;

import java.time.LocalDate;

@Entity
@Table(name = "stock")
public class Stock {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "idstock", nullable = false)
    private Integer id;

    @Column(name = "designation", length = 254)
    private String designation;

    @Column(name = "qrcode", length = 254)
    private String qrcode;

    @Column(name = "datecreation")
    private LocalDate datecreation;

    @Column(name = "etat")
    private Boolean etat;

    @Column(name = "datemodification")
    private LocalDate datemodification;

    public Integer getId() {
        return id;
    }

    public void setId(Integer id) {
        this.id = id;
    }

    public String getDesignation() {
        return designation;
    }

    public void setDesignation(String designation) {
        this.designation = designation;
    }

    public String getQrcode() {
        return qrcode;
    }

    public void setQrcode(String qrcode) {
        this.qrcode = qrcode;
    }

    public LocalDate getDatecreation() {
        return datecreation;
    }

    public void setDatecreation(LocalDate datecreation) {
        this.datecreation = datecreation;
    }

    public Boolean getEtat() {
        return etat;
    }

    public void setEtat(Boolean etat) {
        this.etat = etat;
    }

    public LocalDate getDatemodification() {
        return datemodification;
    }

    public void setDatemodification(LocalDate datemodification) {
        this.datemodification = datemodification;
    }

}