# 📌 Proyecto Gestión de Nómina – SENA

## 📖 Descripción General
Este proyecto corresponde al desarrollo de un **Sistema de Gestión de Nómina**

La aplicación permite gestionar empleados, ventas, horas extras y calcular la nómina mensual, aplicando reglas de negocio reales del contexto empresarial colombiano. El sistema fue desarrollado siguiendo una **arquitectura por capas**, buenas prácticas de codificación y lineamientos establecidos en la actividad.

---

##  Objetivo del Proyecto
Desarrollar un software funcional que permita:

- Registrar y consultar empleados.
- Registrar ventas por empleado.
- Registrar y consultar horas extras.
- Calcular la nómina mensual teniendo en cuenta:
  - Salario base
  - Horas extras del mes
  - Comisiones por ventas
  - Auxilio de transporte
  - Deducciones de ley (Salud, Pensión, ARL)
- Consultar nóminas por mes y año.
- Garantizar la organización del código, modularidad y trazabilidad.

---

##  Arquitectura del Software

El sistema está basado en una **arquitectura cliente-servidor**, distribuida en capas:

###  Backend (Spring Boot)
- **Capa Controlador (`controller`)**
  - Expone los endpoints REST.
- **Capa Servicio (`service`)**
  - Contiene la lógica de negocio.
- **Capa Repositorio (`repository`)**
  - Acceso a datos con JPA/Hibernate.
- **Capa Modelo (`model`)**
  - Entidades del dominio.
- **Capa DTO (`dto`)**
  - Objetos de transferencia de datos.

### Frontend (React)
- Componentes por módulo:
  - Gestión de empleados
  - Gestión de ventas
  - Gestión de horas extras
  - Cálculo y consulta de nómina
- Comunicación con backend mediante API REST.
- Manejo de estado con React Hooks.

---

## Módulos Desarrollados

### Gestión de Empleados
- Registro y consulta de empleados.
- Búsqueda por tipo y número de identificación.

###  Gestión de Ventas
- Registro de ventas por empleado.
- Consulta de ventas por rango de fechas.
- Cálculo automático del total vendido.

### Gestión de Horas Extras
- Registro de horas extras por empleado.
- Cálculo automático de horas según rango horario.
- Consulta de horas extras registradas.

###  Gestión de Nómina
- Cálculo de nómina mensual.
- Considera:
  - Ventas del mes
  - Horas extras del mes
  - Comisión del 2% si supera $10.000.000
  - Auxilio de transporte
  - Deducciones legales
- Consulta de nómina por mes y año.
- Prevención de doble nómina en el mismo periodo.

---

## Seguridad
- Implementación básica de autenticación.
- Encriptación de contraseñas usando **BCrypt**.
- Uso de Spring Security a nivel de dependencias (configuración mínima para desarrollo).
- Control de acceso preparado para futuras extensiones.

---

##  Pruebas
- Pruebas funcionales realizadas mediante:
  - Postman (backend)
  - Navegador (frontend)
- Validación de reglas de negocio en cada módulo.
- Manejo de errores y mensajes claros al usuario.

---

##  Tecnologías Utilizadas

### Backend
- Java 17
- Spring Boot 3
- Spring Data JPA
- Hibernate
- MySQL
- Maven
- Lombok

### Frontend
- React
- JavaScript
- HTML5
- CSS
- Fetch API

### Herramientas
- IntelliJ IDEA
- Visual Studio Code
- Git / GitHub
- Postman

---

##  Base de Datos
- Motor: **MySQL**
- Configuración mediante `application.properties`
- Entidades persistidas con JPA
- Relaciones correctamente definidas entre tablas

---

##  Cómo Ejecutar el Proyecto

###  Backend
1. Abrir el proyecto en IntelliJ IDEA.
2. Configurar la base de datos MySQL.
3. Ejecutar:
   ```bash
   mvn spring-boot:run
El backend se ejecuta en:

http://localhost:8080
 Frontend
Abrir la carpeta frontend.

Instalar dependencias:

npm install
Ejecutar:

npm run dev
Acceder desde el navegador.

 Metodología de Desarrollo
Metodología ágil (Scrum).

División del sistema en módulos reutilizables.

Uso de historias de usuario.

Desarrollo incremental.

Control de versiones con Git.

 Control de Versiones
Repositorio gestionado con Git.

Repositorio remoto en GitHub.

Commits descriptivos y estructurados.

 URL del Repositorio
 Repositorio GitHub:

https://https://github.com/Williambermeo/gestion-nomina-sena


 Entregables de la Evidencia
Código fuente completo (backend y frontend).

Archivos compilados.

Documentación técnica.

URL del repositorio GitHub.

 Autor
William Esteban Bermeo Leyton
Estudiante – ADSO
SENA
2026