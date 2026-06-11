package com.example.isotec.controller;

import com.example.isotec.dto.ConfirmarPedidoRequest;
import com.example.isotec.dto.PedidoResponse;
import com.example.isotec.service.PedidoService;
import com.example.isotec.service.ResponseMapperService;
import jakarta.validation.Valid;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/pedidos")
public class PedidoController {

    private final PedidoService pedidoService;
    private final ResponseMapperService responseMapperService;

    public PedidoController(PedidoService pedidoService,
                            ResponseMapperService responseMapperService) {
        this.pedidoService = pedidoService;
        this.responseMapperService = responseMapperService;
    }

    @PostMapping("/confirmar")
    public PedidoResponse confirmarPedido(@Valid @RequestBody ConfirmarPedidoRequest request,
                                          Authentication authentication) {
        return responseMapperService.toPedidoResponse(
                pedidoService.confirmarPedido(authentication.getName(), request)
        );
    }

    @GetMapping("/mis-pedidos")
    public List<PedidoResponse> listarMisPedidos(Authentication authentication) {
        return pedidoService.listarMisPedidos(authentication.getName())
                .stream()
                .map(responseMapperService::toPedidoResponse)
                .toList();
    }

    @GetMapping("/{id}")
    public PedidoResponse obtenerPedido(@PathVariable Long id,
                                        Authentication authentication) {
        return responseMapperService.toPedidoResponse(
                pedidoService.obtenerMiPedidoPorId(authentication.getName(), id)
        );
    }
}