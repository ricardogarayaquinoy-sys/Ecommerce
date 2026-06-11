package com.example.isotec.dto;

import jakarta.validation.constraints.NotNull;

public class ConfirmarPedidoRequest {

    @NotNull(message = "La dirección es obligatoria")
    private Long direccionId;

    public ConfirmarPedidoRequest() {
    }

    public Long getDireccionId() {
        return direccionId;
    }

    public void setDireccionId(Long direccionId) {
        this.direccionId = direccionId;
    }
}