# CAAP PLUS

**Plataforma Integral de Gestión Operativa y Comunicación Empresarial**

Proyecto académico de **Seminario de Proyecto II**, Ingeniería de Software, Universidad Abierta para Adultos (UAPA).

## 1. Descripción

CAAP PLUS es una aplicación web orientada a pequeñas y medianas empresas de República Dominicana. Busca centralizar las tareas, la información operativa y futuras herramientas de colaboración, reduciendo el uso de hojas de cálculo y comunicaciones dispersas.

Este repositorio contiene el frontend React, la API ASP.NET Core y el acceso a SQL Server. El estado que se describe a continuación corresponde a los avances comunicados por el autor; las pruebas del paquete publicado deben verificarse por separado.

## 2. Integrante y responsabilidades

- **Carlos Alberto Abreu Payano**
- **Matrícula:** 100063167
- **Equipo:** CAAP Tech Solutions (desarrollo individual)
- **Funciones:** líder de proyecto, análisis de requerimientos, diseño UI/UX, desarrollo full stack, pruebas y documentación.

## 3. Stack tecnológico

| Capa | Tecnología |
| --- | --- |
| Frontend | React, Vite, JavaScript, Bootstrap, React Router |
| Backend | C#, ASP.NET Core Web API, Minimal APIs |
| Persistencia | Entity Framework Core y SQL Server |
| Documentación de API | OpenAPI y Scalar |
| Arquitectura | Separación por capas inspirada en Clean Architecture |
| Gestión | Git, GitHub, Trello |
| Publicación prevista | ASP.NET Core sirviendo el frontend compilado; Azure como opción futura |

**Entorno local comunicado:** SDK .NET 11.0.100; servidor de desarrollo de API en `http://localhost:5062`. Los puertos pueden cambiar según `launchSettings.json`.

## 4. Funcionalidades y estado

| Funcionalidad | Estado comunicado |
| --- | --- |
| Conexión a SQL Server y consulta de las 10 tablas | Validada mediante `/api/database/test` |
| Login contra usuarios de SQL Server | Funcional según confirmación del autor |
| Autenticación JWT y rutas protegidas | Funcional según confirmación del autor |
| Listado y filtrado de tareas | Funcional según confirmación del autor |
| Crear, editar y eliminar tareas | Funcional según confirmación del autor; eliminación condicionada por relaciones |
| Navegación Login / Dashboard / Tareas / Formulario | Implementada |
| Dashboard con indicadores reales | No confirmado, puede conservar valores de demostración |
| Gestión documental, mensajería y reportes | Fuera de lo verificado en esta beta |
| Build integrado distribuible | Preparación indicada; validación en otro entorno pendiente |

**Alcance de la beta:** autenticación y gestión de tareas. No afirmar que otras historias *Must have* están terminadas sin probarlas y actualizar el backlog.

## 5. Estructura del repositorio

```text
CAAPPLUS/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
├── backend/
│   ├── CAAPPLUS.API/
│   │   ├── Endpoints/
│   │   ├── Services/
│   │   ├── Program.cs
│   │   └── appsettings.json
│   ├── CAAPPLUS.Application/
│   ├── CAAPPLUS.Domain/
│   │   └── Entities/
│   ├── CAAPPLUS.Infrastructure/
│   ├── CAAPPLUS.Persistence/
│   │   └── Context/ApplicationDbContext.cs
│   └── CAAPPLUS.sln
├── database/
├── docs/
├── tests/
└── README.md
```

La estructura es orientativa: algunos archivos y carpetas dependen de la implementación efectiva del repositorio.

## 6. Arquitectura y flujo de datos

1. El usuario navega en React, que invoca la API mediante HTTP.
2. ASP.NET Core recibe la petición y valida el token JWT en rutas protegidas.
3. Los endpoints utilizan Entity Framework Core a través de `ApplicationDbContext`.
4. Entity Framework Core consulta o modifica SQL Server (`CAAPPLUS`).
5. La API devuelve JSON y React actualiza la interfaz.

Capas y proyectos: `API` (presentación HTTP), `Application` (casos de uso previstos), `Domain` (entidades), `Persistence` (Entity Framework Core) e `Infrastructure` (servicios). **La implementación actual del CRUD utiliza endpoints que acceden directamente al DbContext**; separar esa lógica en casos de uso y repositorios es una mejora pendiente para cumplir estrictamente Clean Architecture.

### Entidades existentes

`Roles`, `Usuarios`, `Proyectos`, `Tareas`, `Documentos`, `Mensajes`, `Notificaciones`, `Reportes`, `ComentariosTarea`, `HistorialTarea`.

La base de datos ya fue creada con scripts SQL. **No ejecutar migraciones iniciales sobre sus tablas existentes sin antes revisar el esquema y la estrategia de migración.**

## 7. Requisitos para desarrollo

- Windows con .NET SDK compatible con el `TargetFramework` de los proyectos (en el entorno del autor: .NET 11).
- Node.js y npm compatibles con la versión de Vite del proyecto.
- SQL Server accesible con la base de datos `CAAPPLUS` creada y permisos de lectura/escritura.
- VS Code, Git y una terminal PowerShell.

## 8. Configuración segura

Nunca guardar contraseñas de SQL Server ni claves JWT en GitHub.

Desde PowerShell, en el directorio de la API:

```powershell
cd backend/CAAPPLUS.API
dotnet user-secrets init
dotnet user-secrets set "ConnectionStrings:DefaultConnection" "Server=SERVIDOR_SQL;Database=CAAPPLUS;User Id=USUARIO_SQL;Password=CLAVE_PRIVADA;Encrypt=True;TrustServerCertificate=True;"
dotnet user-secrets set "Jwt:Issuer" "CAAPPLUS.API"
dotnet user-secrets set "Jwt:Audience" "CAAPPLUS.Frontend"
```

Generar luego una clave aleatoria y registrarla en los secretos:

```powershell
$key = [Convert]::ToBase64String([System.Security.Cryptography.RandomNumberGenerator]::GetBytes(64))
dotnet user-secrets set "Jwt:Key" "$key"
```

`TrustServerCertificate=True` se reserva para desarrollo local cuando sea necesario. Configurar certificados válidos y cifrado apropiado para un despliegue real. Si alguna credencial ha quedado expuesta en texto plano, cambiarla antes de publicar.

En `frontend/.env` para desarrollo:

```dotenv
VITE_API_URL=http://localhost:5062
```

**Para empaquetar frontend y backend bajo el mismo origen**, cambiar el cliente HTTP para utilizar rutas relativas (`/api/...`) o configurar `VITE_API_URL` vacío antes de compilar, y verificarlo. Las variables `VITE_*` quedan incorporadas al código público durante el build: nunca colocar secretos en ellas.

## 9. Ejecución local

Abrir una terminal para el backend, desde la raíz del repositorio:

```powershell
cd backend
dotnet restore
dotnet build
dotnet run --project CAAPPLUS.API
```

Con el servidor iniciado, comprobar:

- `http://localhost:5062/api/salud`
- `http://localhost:5062/api/database/test` (**solo desarrollo**)
- `http://localhost:5062/scalar/v1` (si Scalar está habilitado)

En otra terminal, desde la raíz:

```powershell
cd frontend
npm install
npm run dev
```

Abrir la URL que muestre Vite. Los orígenes del frontend deben estar admitidos por la configuración CORS del backend.

## 10. Compilación de la beta

### Frontend

```powershell
cd frontend
npm install
npm run build
```

Resultado: `frontend/dist/`.

### Backend

```powershell
cd backend
dotnet publish CAAPPLUS.API -c Release -o ./publish
```

**Despliegue integrado (preparación manual):** copiar el contenido de `frontend/dist/` a `backend/CAAPPLUS.API/wwwroot/` **antes de publicar** (o al directorio `wwwroot` de la publicación), y configurar el servidor para archivos estáticos y fallback a `index.html`. Después comprobar que React invoque `/api` en el mismo origen. Si el frontend se compiló apuntando a `localhost:5062`, reconstruirlo con la configuración adecuada.

La publicación del backend **no incorpora automáticamente SQL Server ni sus usuarios, contraseñas o datos**. El equipo evaluador necesitará acceso autorizado a la base de datos y la configuración privada correspondiente. Para distribución, preferir un entorno alojado de prueba con HTTPS frente a exponer un SQL Server local.

No se ha verificado aquí el ZIP ejecutable en un equipo distinto del autor.

## 11. Pruebas recomendadas antes de entregar

- [ ] Iniciar la beta publicada fuera del entorno de depuración.
- [ ] Iniciar sesión con una cuenta de prueba válida.
- [ ] Rechazar una contraseña incorrecta y una cuenta desactivada.
- [ ] Impedir el acceso sin token a `/api/tareas`.
- [ ] Visualizar las tareas reales de SQL Server.
- [ ] Crear una tarea y confirmar su persistencia tras recargar.
- [ ] Editar una tarea y verificar el cambio en SQL Server.
- [ ] Eliminar una tarea sin dependencias y comprobar el resultado.
- [ ] Mostrar un error controlado si se intenta borrar una tarea con historial o comentarios.
- [ ] Cerrar sesión y bloquear la navegación protegida.
- [ ] Comprobar las rutas internas de React al recargar en la publicación.
- [ ] Probar desde otro ordenador o entorno equivalente.

Marcar los ítems solo después de obtener evidencia de las pruebas.

## 12. Seguridad y limitaciones

- Contraseñas almacenadas mediante hashes verificados con `PasswordHasher`.
- JWT para autenticar peticiones a endpoints protegidos.
- Los permisos **por registro y por rol** deben reforzarse antes de usar datos reales o desplegar públicamente.
- La guarda de rutas en React no reemplaza la autorización del servidor.
- En la beta de desarrollo se utiliza almacenamiento de sesión del navegador para el token; valorar cookies HttpOnly seguras y mecanismos de renovación/revocación para producción.
- Mantener `/api/database/test` inaccesible fuera del entorno de desarrollo.
- No incluir `appsettings` con claves, `.env.local`, secretos ni archivos de datos privados en un commit.

## 13. Estado del proyecto y siguientes pasos

**Hito académico:** Seminario de Proyecto II, Semana 6, preparación de versión beta.

Próximos pasos: estabilizar la publicación integrada, completar las pruebas de aceptación, revisar el backlog *Must have*, reforzar los permisos y preparar evaluación externa de la Semana 7.

## 14. Licencia y contacto

Proyecto académico de Carlos Alberto Abreu Payano. No se declara una licencia de código abierto hasta que el autor la seleccione explícitamente.
