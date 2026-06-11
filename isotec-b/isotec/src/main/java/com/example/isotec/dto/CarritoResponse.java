package com.example.isotec.dto;

import java.util.List;

public class CarritoResponse {

    private Long id;
    private String estado;
    private List<CarritoItemResponse> items;

    public CarritoResponse() {
    }

    public Long getId() {
        return id;
    }

    public String getEstado() {
        return estado;
    }

    public List<CarritoItemResponse> getItems() {
        return items;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public void setEstado(String estado) {
        this.estado = estado;
    }

    public void setItems(List<CarritoItemResponse> items) {
        this.items = items;
    }
}