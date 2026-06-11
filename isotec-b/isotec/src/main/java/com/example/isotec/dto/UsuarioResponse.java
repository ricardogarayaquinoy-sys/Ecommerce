package com.example.isotec.dto;

import java.util.Set;

public class UsuarioResponse {

    private Long id;
    private String nombres;
    private String apellidos;
    private String email;
    private Boolean activo;
    private Boolean bloqueado;
    private Set<String> roles;

    public UsuarioResponse() {
    }

    public UsuarioResponse(Long id, String nombres, String apellidos, String email,
                           Boolean activo, Boolean bloqueado, Set<String> roles) {
        this.id = id;
        this.nombres = nombres;
        this.apellidos = apellidos;
        this.email = email;
        this.activo = activo;
        this.bloqueado = bloqueado;
        this.roles = roles;
    }

    public Long getId() {
        return id;
    }

    public String getNombres() {
        return nombres;
    }

    public String getApellidos() {
        return apellidos;
    }

    public String getEmail() {
        return email;
    }

    public Boolean getActivo() {
        return activo;
    }

    public Boolean getBloqueado() {
        return bloqueado;
    }

    public Set<String> getRoles() {
        return roles;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public void setNombres(String nombres) {
        this.nombres = nombres;
    }

    public void setApellidos(String apellidos) {
        this.apellidos = apellidos;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public void setActivo(Boolean activo) {
        this.activo = activo;
    }

    public void setBloqueado(Boolean bloqueado) {
        this.bloqueado = bloqueado;
    }

    public void setRoles(Set<String> roles) {
        this.roles = roles;
    }
}