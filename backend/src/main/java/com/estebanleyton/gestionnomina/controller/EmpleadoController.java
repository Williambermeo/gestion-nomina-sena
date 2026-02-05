package com.estebanleyton.gestionnomina.controller;

import com.estebanleyton.gestionnomina.model.Empleado;
import com.estebanleyton.gestionnomina.service.EmpleadoService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

/**
 * Controlador REST para operaciones relacionadas con Empleados.
 */
@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/api/empleados")
public class EmpleadoController {

    @Autowired
    private EmpleadoService empleadoService;

    /**
     * Obtener lista de todos los empleados.
     *
     * @return Lista de empleados.
     */
    @GetMapping
    public List<Empleado> listarEmpleados() {
        return empleadoService.listarEmpleados();
    }

    /**
     * Obtener empleado por ID.
     *
     * @param id ID del empleado.
     * @return Empleado encontrado o 404 si no existe.
     */
    @GetMapping("/{id}")
    public ResponseEntity<Empleado> obtenerEmpleadoPorId(@PathVariable Long id) {
        Optional<Empleado> empleado = empleadoService.buscarEmpleadoPorId(id);
        return empleado.map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    /**
     * Crear un nuevo empleado.
     *
     * @param empleado Datos del empleado a crear (validado automáticamente).
     * @return Empleado creado con código 201.
     */
    @PostMapping
    public ResponseEntity<Empleado> crearEmpleado(@Valid @RequestBody Empleado empleado) {
        Empleado nuevoEmpleado = empleadoService.guardarEmpleado(empleado);
        return new ResponseEntity<>(nuevoEmpleado, HttpStatus.CREATED);
    }

    /**
     * Actualizar un empleado existente.
     *
     * @param id       ID del empleado a actualizar.
     * @param empleado Datos actualizados del empleado (validado automáticamente).
     * @return Empleado actualizado o 404 si no existe.
     */
    @PutMapping("/{id}")
    public ResponseEntity<Empleado> actualizarEmpleado(
            @PathVariable Long id,
            @Valid @RequestBody Empleado empleado) {

        Optional<Empleado> empleadoExistente = empleadoService.buscarEmpleadoPorId(id);
        if (empleadoExistente.isEmpty()) {
            return ResponseEntity.notFound().build();
        }

        empleado.setId(id);
        Empleado actualizado = empleadoService.guardarEmpleado(empleado);
        return ResponseEntity.ok(actualizado);
    }

    /**
     * Eliminar un empleado por ID.
     *
     * @param id ID del empleado a eliminar.
     * @return Respuesta vacía con código 204 o 404 si no existe.
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminarEmpleado(@PathVariable Long id) {
        Optional<Empleado> empleado = empleadoService.buscarEmpleadoPorId(id);
        if (empleado.isEmpty()) {
            return ResponseEntity.notFound().build();
        }

        empleadoService.eliminarEmpleado(id);
        return ResponseEntity.noContent().build();
    }
    /**
     * Buscar empleado por tipo de identificación y número.
     *
     * Ejemplo:
     * /api/empleados/buscar?tipo=Cédula&identificacion=1083894079
     */
    /**
     * Buscar empleado por tipo de identificación e identificación
     */
    @GetMapping("/buscar")
    public ResponseEntity<Empleado> buscarPorIdentificacion(
            @RequestParam String tipo,
            @RequestParam String identificacion) {

        Optional<Empleado> empleado = empleadoService
                .buscarPorTipoEIdentificacion(tipo, identificacion);

        return empleado
                .map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

}