package org.cours.backendejb.entities.inventory;

import jakarta.persistence.*;

import java.math.BigDecimal;
import java.time.LocalDate;

@Entity
@Table(name = "article")
public class Article {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "idarticle", nullable = false)
    private Integer id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "idlot", nullable = false)
    private Lot lot;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "idpromotion")
    private Promotion promotion;

    @Column(name = "datecreation")
    private LocalDate datecreation;

    @Column(name = "etat")
    private Boolean etat;

    @Column(name = "qrcode", length = 254)
    private String qrcode;

    @Column(name = "prixachat")
    private BigDecimal prixachat;

    @Column(name = "prixvente")
    private BigDecimal prixvente;

    @Column(name = "tva")
    private BigDecimal tva;

    @Column(name = "quantiteinitial")
    private Integer quantiteinitial;

    @Column(name = "quantitedisponible")
    private Integer quantitedisponible;

    @Column(name = "statut")
    private Boolean statut;

    @Column(name = "dateexpiration")
    private LocalDate dateexpiration;

    public Integer getId() {
        return id;
    }

    public void setId(Integer id) {
        this.id = id;
    }

    public Lot getLot() {
        return lot;
    }

    public void setLot(Lot lot) {
        this.lot = lot;
    }

    public Promotion getPromotion() {
        return promotion;
    }

    public void setPromotion(Promotion promotion) {
        this.promotion = promotion;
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

    public String getQrcode() {
        return qrcode;
    }

    public void setQrcode(String qrcode) {
        this.qrcode = qrcode;
    }

    public BigDecimal getPrixachat() {
        return prixachat;
    }

    public void setPrixachat(BigDecimal prixachat) {
        this.prixachat = prixachat;
    }

    public BigDecimal getPrixvente() {
        return prixvente;
    }

    public void setPrixvente(BigDecimal prixvente) {
        this.prixvente = prixvente;
    }

    public BigDecimal getTva() {
        return tva;
    }

    public void setTva(BigDecimal tva) {
        this.tva = tva;
    }

    public Integer getQuantiteinitial() {
        return quantiteinitial;
    }

    public void setQuantiteinitial(Integer quantiteinitial) {
        this.quantiteinitial = quantiteinitial;
    }

    public Integer getQuantitedisponible() {
        return quantitedisponible;
    }

    public void setQuantitedisponible(Integer quantitedisponible) {
        this.quantitedisponible = quantitedisponible;
    }

    public Boolean getStatut() {
        return statut;
    }

    public void setStatut(Boolean statut) {
        this.statut = statut;
    }

    public LocalDate getDateexpiration() {
        return dateexpiration;
    }

    public void setDateexpiration(LocalDate dateexpiration) {
        this.dateexpiration = dateexpiration;
    }

}