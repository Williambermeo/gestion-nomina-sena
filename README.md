📌 Proyecto Gestión de Nómina – SENA
📖 Descripción General

Este proyecto corresponde al desarrollo de un Sistema de Gestión de Nómina, orientado a la administración de empleados, ventas, horas extras y cálculo de nómina mensual.

La aplicación permite aplicar reglas de negocio reales del contexto empresarial colombiano. El sistema fue desarrollado siguiendo una arquitectura por capas, buenas prácticas de codificación y los lineamientos establecidos en la evidencia formativa.

🎯 Objetivo del Proyecto

Desarrollar un software funcional que permita:

Registrar y consultar empleados.

Registrar y consultar ventas por empleado.

Registrar y consultar horas extras.

Calcular la nómina mensual teniendo en cuenta:

Salario base

Horas extras del mes

Comisiones por ventas

Auxilio de transporte

Deducciones de ley (Salud, Pensión, ARL)

Consultar nóminas por mes y año.

Garantizar organización del código, modularidad y trazabilidad.

🏗️ Arquitectura del Software

El sistema está basado en una arquitectura cliente-servidor, distribuida en capas:

🔹 Backend (Spring Boot)

Capa Controlador (controller)
Expone los endpoints REST.

Capa Servicio (service)
Contiene la lógica de negocio.

Capa Repositorio (repository)
Acceso a datos con JPA/Hibernate.

Capa Modelo (model)
Entidades del dominio.

Capa DTO (dto)
Objetos de transferencia de datos.

🔹 Frontend (React)

Componentes organizados por módulo:

Gestión de empleados

Gestión de ventas

Gestión de horas extras

Cálculo y consulta de nómina

Comunicación con backend mediante API REST.

Manejo de estado con React Hooks.

📦 Módulos Desarrollados
👤 Gestión de Empleados

Registro y consulta de empleados.

Búsqueda por tipo y número de identificación.

Eliminación controlada (solo ADMIN).

Protección de integridad referencial (ventas y nóminas asociadas).

💰 Gestión de Ventas

Registro de ventas por empleado.

Consulta de ventas por rango de fechas.

Cálculo automático del total vendido.

Control de acceso por rol.

⏱️ Gestión de Horas Extras

Registro de horas extras por empleado.

Cálculo automático según rango horario.

Consulta de horas extras registradas.

🧾 Gestión de Nómina

Cálculo de nómina mensual.

Considera:

Ventas del mes

Horas extras del mes

Comisión del 2% si supera $10.000.000

Auxilio de transporte

Deducciones legales

Consulta de nómina por mes y año.

Prevención de doble nómina en el mismo periodo.

🔐 Seguridad

Implementación de autenticación real contra backend, validando usuarios y contraseñas almacenados en la base de datos.

Manejo de roles de usuario (ADMIN, RRHH, SUPERVISOR) con control de acceso por funcionalidad.

Validación de permisos en el backend mediante encabezados HTTP (Rol) y lógica centralizada (RolValidator).

Restricción de operaciones críticas:

Solo ADMIN puede eliminar empleados.

Solo ADMIN y SUPERVISOR pueden registrar y consultar ventas.

Solo ADMIN y RRHH pueden calcular y consultar nómina.

Control de acceso adicional en el frontend, bloqueando vistas según el rol del usuario autenticado.

Manejo de errores de autorización con respuestas HTTP claras (403 Forbidden, 409 Conflict).

Protección de la integridad de la información:

Bloqueo de eliminación de empleados con ventas o nóminas asociadas.

Arquitectura de seguridad preparada para:

Integración futura con Spring Security completo

Autenticación basada en tokens JWT

🧪 Pruebas

Pruebas funcionales realizadas mediante:

Postman (backend)

Navegador web (frontend)

Validación de reglas de negocio en cada módulo.

Verificación de roles y restricciones de acceso.

Manejo de errores con mensajes claros al usuario.

🛠️ Tecnologías Utilizadas
Backend

Java 17

Spring Boot 3

Spring Data JPA

Hibernate

MySQL

Maven

Lombok

Frontend

React

JavaScript

HTML5

CSS

Fetch API

Herramientas

IntelliJ IDEA

Visual Studio Code

Git / GitHub

Postman

🗄️ Base de Datos

Motor: MySQL

Configuración mediante application.properties

Entidades persistidas con JPA

Relaciones correctamente definidas entre tablas

Restricciones de integridad referencial activas

▶️ Cómo Ejecutar el Proyecto
Backend

Abrir el proyecto en IntelliJ IDEA.

Configurar la base de datos MySQL.

Ejecutar:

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

🔁 Metodología de Desarrollo

Metodología ágil (Scrum).

Desarrollo incremental.

Uso de historias de usuario.

División del sistema en módulos reutilizables.

Control de versiones con Git.

🧾 Control de Versiones

Repositorio gestionado con Git.

Repositorio remoto en GitHub.

Commits descriptivos y estructurados.

🔗 URL del Repositorio

Repositorio GitHub:
👉 https://github.com/Williambermeo/gestion-nomina-sena

📦 Entregables de la Evidencia

Código fuente completo (backend y frontend).

Archivos ejecutables.

Documentación técnica.

Manuales técnicos.

URL del repositorio GitHub.

✍️ Autor

William Esteban Bermeo Leyton
Estudiante – ADSO
SENA – 2026