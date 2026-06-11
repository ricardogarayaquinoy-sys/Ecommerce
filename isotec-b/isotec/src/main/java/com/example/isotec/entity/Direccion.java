package com.example.isotec.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "direcciones")
public class Direccion {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(optional = false)
    @JoinColumn(name = "usuario_id")
    private Usuario usuario;

    @Column(nullable = false)
    private String departamento;

    @Column(nullable = false)
    private String provincia;

    @Column(nullable = false)
    private String distrito;

    @Column(name = "direccion_linea", nullable = false)
    private String direccionLinea;

    private String referencia;

    @Column(name = "codigo_postal")
    private String codigoPostal;

    private Boolean predeterminada = false;

    private Boolean activo = true;

    public Direccion() {
    }

    public Long getId() {
        return id;
    }

    public Usuario getUsuario() {
        return usuario;
    }

    public String getDepartamento() {
        return departamento;
    }

    public String getProvincia() {
        return provincia;
    }

    public String getDistrito() {
        return distrito;
    }

    public String getDireccionLinea() {
        return direccionLinea;
    }

    public String getReferencia() {
        return referencia;
    }

    public String getCodigoPostal() {
        return codigoPostal;
    }

    public Boolean getPredeterminada() {
        return predeterminada;
    }

    public Boolean getActivo() {
        return activo;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public void setUsuario(Usuario usuario) {
        this.usuario = usuario;
    }

    public void setDepartamento(String departamento) {
        this.departamento = departamento;
    }

    public void setProvincia(String provincia) {
        this.provincia = provincia;
    }

    public void setDistrito(String distrito) {
        this.distrito = distrito;
    }

    public void setDireccionLinea(String direccionLinea) {
        this.direccionLinea = direccionLinea;
    }

    public void setReferencia(String referencia) {
        this.referencia = referencia;
    }

    public void setCodigoPostal(String codigoPostal) {
        this.codigoPostal = codigoPostal;
    }

    public void setPredeterminada(Boolean predeterminada) {
        this.predeterminada = predeterminada;
    }

    public void setActivo(Boolean activo) {
        this.activo = activo;
    }
}