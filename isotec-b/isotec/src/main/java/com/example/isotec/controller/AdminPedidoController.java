package com.example.isotec.controller;

import com.example.isotec.dto.ActualizarEstadoPedidoRequest;
import com.example.isotec.dto.PedidoResponse;
import com.example.isotec.service.PedidoService;
import com.example.isotec.service.ResponseMapperService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin/pedidos")
public class AdminPedidoController {

    private final PedidoService pedidoService;
    private final ResponseMapperService responseMapperService;

    public AdminPedidoController(PedidoService pedidoService,
                                 ResponseMapperService responseMapperService) {
        this.pedidoService = pedidoService;
        this.responseMapperService = responseMapperService;
    }

    @GetMapping
    public List<PedidoResponse> listarTodos() {
        return pedidoService.listarTodos()
                .stream()
                .map(responseMapperService::toPedidoResponse)
                .toList();
    }

    @PatchMapping("/{id}/estado")
    public PedidoResponse actualizarEstado(@PathVariable Long id,
                                           @RequestBody ActualizarEstadoPedidoRequest request) {
        return responseMapperService.toPedidoResponse(
                pedidoService.actualizarEstado(id, request)
        );
    }
}