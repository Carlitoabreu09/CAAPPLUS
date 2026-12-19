CREATE DATABASE CAAPPLUS;
GO

USE CAAPPLUS;
GO

CREATE TABLE Roles
(
    IdRol INT PRIMARY KEY IDENTITY(1,1),
    NombreRol VARCHAR(50) NOT NULL,
    Descripcion VARCHAR(200)
);

GO

CREATE TABLE Usuarios
(
    IdUsuario INT PRIMARY KEY IDENTITY(1,1),
    NombreCompleto VARCHAR(150) NOT NULL,
    CorreoElectronico VARCHAR(150) NOT NULL UNIQUE,
    PasswordHash VARCHAR(255) NOT NULL,
    Telefono VARCHAR(20),
    Estado BIT NOT NULL DEFAULT 1,
    FechaRegistro DATETIME NOT NULL DEFAULT GETDATE(),

    IdRol INT NOT NULL,

    FOREIGN KEY (IdRol)
        REFERENCES Roles(IdRol)
);

GO

CREATE TABLE Proyectos
(
    IdProyecto INT PRIMARY KEY IDENTITY(1,1),
    NombreProyecto VARCHAR(150) NOT NULL,
    Descripcion VARCHAR(500),
    FechaInicio DATE,
    FechaFin DATE,
    Estado VARCHAR(50) DEFAULT 'Activo'
);

GO

CREATE TABLE Tareas
(
    IdTarea INT PRIMARY KEY IDENTITY(1,1),

    Titulo VARCHAR(150) NOT NULL,
    Descripcion VARCHAR(MAX),

    Prioridad VARCHAR(20) NOT NULL,
    Estado VARCHAR(50) NOT NULL DEFAULT 'Pendiente',

    FechaCreacion DATETIME DEFAULT GETDATE(),
    FechaLimite DATETIME,

    IdUsuarioAsignado INT NOT NULL,
    IdProyecto INT NOT NULL,

    FOREIGN KEY(IdUsuarioAsignado)
        REFERENCES Usuarios(IdUsuario),

    FOREIGN KEY(IdProyecto)
        REFERENCES Proyectos(IdProyecto)
);

GO

CREATE TABLE Documentos
(
    IdDocumento INT PRIMARY KEY IDENTITY(1,1),

    NombreDocumento VARCHAR(200) NOT NULL,
    Descripcion VARCHAR(500),

    RutaArchivo VARCHAR(500),
    FechaCarga DATETIME DEFAULT GETDATE(),

    IdUsuario INT NOT NULL,

    FOREIGN KEY(IdUsuario)
        REFERENCES Usuarios(IdUsuario)
);

GO

CREATE TABLE Mensajes
(
    IdMensaje INT PRIMARY KEY IDENTITY(1,1),

    Asunto VARCHAR(150),
    Contenido VARCHAR(MAX),

    FechaEnvio DATETIME DEFAULT GETDATE(),

    IdRemitente INT NOT NULL,
    IdDestinatario INT NOT NULL,

    FOREIGN KEY(IdRemitente)
        REFERENCES Usuarios(IdUsuario),

    FOREIGN KEY(IdDestinatario)
        REFERENCES Usuarios(IdUsuario)
);

GO

CREATE TABLE Notificaciones
(
    IdNotificacion INT PRIMARY KEY IDENTITY(1,1),

    Titulo VARCHAR(150),
    Mensaje VARCHAR(MAX),

    Leida BIT DEFAULT 0,
    FechaCreacion DATETIME DEFAULT GETDATE(),

    IdUsuario INT NOT NULL,

    FOREIGN KEY(IdUsuario)
        REFERENCES Usuarios(IdUsuario)
);

GO

CREATE TABLE Reportes
(
    IdReporte INT PRIMARY KEY IDENTITY(1,1),

    NombreReporte VARCHAR(150),
    TipoReporte VARCHAR(100),

    FechaGeneracion DATETIME DEFAULT GETDATE(),

    GeneradoPor INT NOT NULL,

    FOREIGN KEY(GeneradoPor)
        REFERENCES Usuarios(IdUsuario)
);

GO

CREATE TABLE ComentariosTarea
(
    IdComentario INT PRIMARY KEY IDENTITY(1,1),

    Comentario VARCHAR(MAX),
    FechaComentario DATETIME DEFAULT GETDATE(),

    IdTarea INT NOT NULL,
    IdUsuario INT NOT NULL,

    FOREIGN KEY(IdTarea)
        REFERENCES Tareas(IdTarea),

    FOREIGN KEY(IdUsuario)
        REFERENCES Usuarios(IdUsuario)
);

GO

CREATE TABLE HistorialTarea
(
    IdHistorial INT PRIMARY KEY IDENTITY(1,1),

    EstadoAnterior VARCHAR(50),
    EstadoNuevo VARCHAR(50),

    FechaCambio DATETIME DEFAULT GETDATE(),

    IdTarea INT NOT NULL,
    IdUsuario INT NOT NULL,

    FOREIGN KEY(IdTarea)
        REFERENCES Tareas(IdTarea),

    FOREIGN KEY(IdUsuario)
        REFERENCES Usuarios(IdUsuario)
);

GO

INSERT INTO Roles
(NombreRol, Descripcion)
VALUES
('Administrador','Control total'),
('Supervisor','Gestiona operaciones'),
('Empleado','Acceso limitado');

------------------------------------------------

INSERT INTO Usuarios
(
NombreCompleto,
CorreoElectronico,
PasswordHash,
Telefono,
IdRol
)
VALUES
('Carlos Alberto Abreu','carlos@caapplus.com','123456','8095550001',1),

('Juan Perez',
'juan@caapplus.com',
'123456',
'8095550002',
2),

('Maria Lopez',
'maria@caapplus.com',
'123456',
'8095550003',
3);

------------------------------------------------

INSERT INTO Proyectos
(
NombreProyecto,
Descripcion,
FechaInicio
)
VALUES
('CAAP PLUS MVP',
'Version inicial',
'2026-09-01'),

('Portal Clientes',
'Modulo clientes',
'2026-10-01'),

('Dashboard Ejecutivo',
'Indicadores empresariales',
'2026-11-01');

------------------------------------------------

INSERT INTO Tareas
(
Titulo,
Descripcion,
Prioridad,
IdUsuarioAsignado,
IdProyecto
)
VALUES
('Diseñar Login',
'Pantalla principal',
'Alta',
1,
1),

('Crear Dashboard',
'Indicadores principales',
'Alta',
2,
1),

('Gestion Documental',
'Modulo documentos',
'Media',
3,
1);

------------------------------------------------

INSERT INTO Documentos
(
NombreDocumento,
Descripcion,
RutaArchivo,
IdUsuario
)
VALUES
(
'Manual Usuario',
'Manual sistema',
'/docs/manual.pdf',
1
),

(
'Analisis',
'Requerimientos',
'/docs/requerimientos.pdf',
2
),

(
'Arquitectura',
'Documento tecnico',
'/docs/arquitectura.pdf',
3
);

------------------------------------------------

INSERT INTO Mensajes
(
Asunto,
Contenido,
IdRemitente,
IdDestinatario
)
VALUES
(
'Bienvenido',
'Inicio proyecto',
1,
2
),

(
'Reunion',
'Planificacion Sprint',
2,
3
),

(
'Entrega',
'Revision sistema',
3,
1
);

------------------------------------------------

INSERT INTO Notificaciones
(
Titulo,
Mensaje,
IdUsuario
)
VALUES
(
'Tarea Asignada',
'Nueva tarea creada',
1
),

(
'Documento Compartido',
'Nuevo documento disponible',
2
),

(
'Reporte Generado',
'Reporte mensual listo',
3
);

------------------------------------------------

INSERT INTO Reportes
(
NombreReporte,
TipoReporte,
GeneradoPor
)
VALUES
(
'Productividad',
'Operativo',
1
),

(
'Tareas Pendientes',
'Ejecutivo',
2
),

(
'Documentos',
'Administrativo',
3
);

------------------------------------------------

INSERT INTO ComentariosTarea
(
Comentario,
IdTarea,
IdUsuario
)
VALUES
(
'Tarea iniciada',
1,
1
),

(
'En progreso',
2,
2
),

(
'Pendiente revision',
3,
3
);

------------------------------------------------

INSERT INTO HistorialTarea
(
EstadoAnterior,
EstadoNuevo,
IdTarea,
IdUsuario
)
VALUES
(
'Pendiente',
'En Progreso',
1,
1
),

(
'En Progreso',
'Completada',
2,
2
),

(
'Pendiente',
'Cancelada',
3,
3
);

GO


select * from Roles
select * from Tareas