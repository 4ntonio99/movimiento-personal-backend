<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

---

## 🏛️ Arquitectura del Proyecto

Este proyecto utiliza **Clean Architecture** (Arquitectura Hexagonal). El objetivo es que la lógica de negocio sea independiente de la base de datos, del framework y de cualquier agente externo.

### Flujo de Dependencias
> **Regla de Oro:** Las dependencias siempre apuntan hacia adentro. El `Dominio` no conoce a la `Infraestructura`.

---

## 🚀 Comandos de Operación
# Instalación
$ npm install

# Desarrollo
$ npm run start:dev

# Producción
$ npm run start:prod

# Pruebas Unitarias
$ npm run test

# Enterprise Architecture: Staff Movement Management 🛡️

Este proyecto está diseñado bajo los principios de **Arquitectura Hexagonal** y **Clean Architecture**. Su propósito es garantizar un crecimiento escalable, mantenible y seguro, permitiendo el manejo de múltiples bases de datos e información altamente sensible.

---

## 🛠️ Guía para Desarrolladores
Para mantener el crecimiento controlado, al añadir una funcionalidad:

1.Define la Entidad en Dominio.

2.Crea la Interfaz del Repositorio en Dominio.

3.Implementa el Servicio en Aplicación.

4.Implementa el Repositorio y Schema en Infraestructura.

5.Expón el Endpoint en el Controlador.

---
## 🏗️ Estructura Global del Proyecto

Este diagrama representa la organización de alto nivel del proyecto. Es el orquestador de todos los módulos y recursos globales.

```text
src/
├── app.module.ts                 # Orquestador: Une módulos de negocio y replicación.
├── database/                     # CAPA GLOBAL DE DATOS
│   ├── database.module.ts        # Configuración de TypeORM / MySQL.
│   └── progress-odbc.provider.ts # Configuración y Pool de conexión a Progress.
├── common/                       # Utilidades, decoradores y excepciones globales.
└── modules/
    │
    ├── staff-movement/           # MÓDULO DE NEGOCIO (Moderno)
    │   ├── staff-movement.module.ts
    │   ├── domain/               
    │   │   ├── entities/         # Reglas de negocio puras.
    │   │   └── repositories/     # Contratos (Aquí añadirás el método 'upsert').
    │   ├── application/          
    │   │   └── services/         # Casos de uso de la App moderna.
    │   └── infrastructure/       
    │       ├── controllers/      # Endpoints para la futura App.
    │       └── persistence/      # Implementación MySQL (Aquí se hace el 'upsert' real).
    │
    └── replication/              # MÓDULO DE SINCRONIZACIÓN (El Espejo)
        ├── replication.module.ts # Conecta la infraestructura de Progress con el Negocio.
        ├── application/
        │   └── sync-staff.use-case.ts # Lógica de: Leer Progress -> Mapear -> Guardar MySQL.
        └── infrastructure/
            ├── cli/
            │   └── sync.command.ts    # Comando para ejecutar desde terminal.
            └── persistence/
                └── progress-cdc.repo.ts # Consultas directas a tablas CDC de Progress.
```
            

## 🎯 Detalle de Sub-Aplicación (Módulo)

```text
src/modules/staff-movement/
├── domain/                      <-- 🟣 EL CORAZÓN (Sin dependencias externas)
│   ├── entities/                
│   │   └── movement.entity.ts   <-- Lógica de negocio pura (Reglas).
│   └── repositories/            
│       └── staff.repository.ts  <-- INTERFAZ (Contrato de lo que el negocio necesita).
├── application/                 <-- 🔵 EL DIRECTOR (Orquestación)
│   ├── services/
│   │   └── movement.service.ts  <-- Ejecuta la lógica usando los contratos de dominio.
│   └── dtos/                    <-- Contratos de entrada/salida (Validación).
├── infrastructure/              <-- 🟢 IMPLEMENTACIÓN TÉCNICA (El mundo real)
│   ├── persistence/
│   │   ├── typeorm/             <-- Motor de persistencia (Cambiable).
│   │   │   ├── schemas/         <-- Definición de tablas/colecciones.
│   │   │   └── staff.mysql.repo.ts <-- Implementación Real del contrato de dominio.
│   └── controllers/
│       └── movement.controller.ts <-- El "Portero": Recibe peticiones HTTP.
└── staff-movement.module.ts     <-- EL PEGAMENTO: Une las capas en NestJS.
```
## 🔄 Módulo de Replicación (The Data Bridge)

### ¿Qué es?
El módulo de `Replication` es un **Adaptador de Infraestructura especializado**. Su única responsabilidad es actuar como un puente de sincronización entre el sistema legado (**Progress OpenEdge**) y nuestra nueva arquitectura en **MySQL**.

### ¿Por qué existe?
Para garantizar que la nueva aplicación tenga datos actualizados en tiempo real (o bajo demanda) sin obligar a la empresa a dejar de usar las aplicaciones actuales de inmediato. Esto nos permite:
1.  **Migración Progresiva:** La App moderna coexiste con la antigua.
2.  **Cero Interrupción:** Los datos fluyen de Progress a MySQL sin afectar la operación diaria.
3.  **Limpieza de Datos:** Durante la replicación, transformamos esquemas antiguos a modelos de dominio modernos.

### Arquitectura del Espejo
Este módulo utiliza una estrategia de **CDC (Change Data Capture)** manual:
* **Lector (Infrastructure):** Consulta las tablas de seguimiento de cambios en Progress vía ODBC.
* **Mapeador (Application):** Traduce los campos del sistema viejo (ej. `CUST-NM`) a nuestras entidades modernas (ej. `fullName`).
* **Escritor (Domain Repository):** Utiliza los mismos repositorios de la App para realizar operaciones de `upsert` (Update or Insert) en MySQL.

### ¿Cómo se usa?
La sincronización se dispara manualmente desde la terminal para mantener un control total sobre el proceso:
```bash
$npm run sync:staff    # Sincroniza movimientos de personal$ npm run sync:payroll  # Sincroniza datos de nómina (Próximamente)