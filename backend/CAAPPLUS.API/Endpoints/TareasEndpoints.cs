using CAAPPLUS.Domain.Entities;
using CAAPPLUS.Persistence.Context;
using Microsoft.EntityFrameworkCore;

namespace CAAPPLUS.API.Endpoints;

public static class TareasEndpoints
{
    public record TareaRequest(
        string Titulo,
        string? Descripcion,
        string Prioridad,
        string Estado,
        DateTime? FechaLimite,
        int IdUsuarioAsignado,
        int IdProyecto
    );

    public static void MapTareasEndpoints(this WebApplication app)
    {
        var grupo = app.MapGroup("/api/tareas")
    .RequireAuthorization();

        // CONSULTAR TODAS LAS TAREAS
        grupo.MapGet("/", async (ApplicationDbContext db) =>
        {
            var tareas = await db.Tareas
                .AsNoTracking()
                .OrderByDescending(t => t.IdTarea)
                .Select(t => new
                {
                    t.IdTarea,
                    t.Titulo,
                    t.Descripcion,
                    t.Prioridad,
                    t.Estado,
                    t.FechaCreacion,
                    t.FechaLimite,
                    t.IdUsuarioAsignado,
                    t.IdProyecto,
                    Responsable =
                        t.IdUsuarioAsignadoNavigation.NombreCompleto,
                    Proyecto =
                        t.IdProyectoNavigation.NombreProyecto
                })
                .ToListAsync();

            return Results.Ok(tareas);
        }).RequireAuthorization();

        // CONSULTAR UNA TAREA POR ID
        grupo.MapGet("/{id:int}", async (
            int id,
            ApplicationDbContext db) =>
        {
            var tarea = await db.Tareas
                .AsNoTracking()
                .Where(t => t.IdTarea == id)
                .Select(t => new
                {
                    t.IdTarea,
                    t.Titulo,
                    t.Descripcion,
                    t.Prioridad,
                    t.Estado,
                    t.FechaLimite,
                    t.IdUsuarioAsignado,
                    t.IdProyecto
                })
                .FirstOrDefaultAsync();

            return tarea is null
                ? Results.NotFound()
                : Results.Ok(tarea);
        }).RequireAuthorization();

        // CREAR TAREA
        grupo.MapPost("/", async (
            TareaRequest request,
            ApplicationDbContext db) =>
        {
            var error = await Validar(request, db);

            if (error is not null)
                return Results.BadRequest(new { mensaje = error });

            var tarea = new Tarea
            {
                Titulo = request.Titulo.Trim(),
                Descripcion = request.Descripcion,
                Prioridad = request.Prioridad,
                Estado = request.Estado,
                FechaCreacion = DateTime.Now,
                FechaLimite = request.FechaLimite,
                IdUsuarioAsignado = request.IdUsuarioAsignado,
                IdProyecto = request.IdProyecto
            };

            db.Tareas.Add(tarea);
            await db.SaveChangesAsync();

            return Results.Created(
                $"/api/tareas/{tarea.IdTarea}",
                new
                {
                    tarea.IdTarea,
                    mensaje = "Tarea creada correctamente"
                });
        });

        // ACTUALIZAR TAREA
        grupo.MapPut("/{id:int}", async (
            int id,
            TareaRequest request,
            ApplicationDbContext db) =>
        {
            var tarea = await db.Tareas.FindAsync(id);

            if (tarea is null)
                return Results.NotFound();

            var error = await Validar(request, db);

            if (error is not null)
                return Results.BadRequest(new { mensaje = error });

            tarea.Titulo = request.Titulo.Trim();
            tarea.Descripcion = request.Descripcion;
            tarea.Prioridad = request.Prioridad;
            tarea.Estado = request.Estado;
            tarea.FechaLimite = request.FechaLimite;
            tarea.IdUsuarioAsignado = request.IdUsuarioAsignado;
            tarea.IdProyecto = request.IdProyecto;

            await db.SaveChangesAsync();

            return Results.Ok(new
            {
                mensaje = "Tarea actualizada correctamente"
            });
        });

        // ELIMINAR TAREA
        grupo.MapDelete("/{id:int}", async (
            int id,
            ApplicationDbContext db) =>
        {
            var tarea = await db.Tareas.FindAsync(id);

            if (tarea is null)
                return Results.NotFound();

            // Evitar errores por relaciones existentes.
            bool tieneComentarios = await db.ComentariosTareas
                .AnyAsync(c => c.IdTarea == id);

            bool tieneHistorial = await db.HistorialTareas
                .AnyAsync(h => h.IdTarea == id);

            if (tieneComentarios || tieneHistorial)
            {
                return Results.Conflict(new
                {
                    mensaje =
                        "No se puede eliminar la tarea porque tiene " +
                        "comentarios o historial asociado."
                });
            }

            db.Tareas.Remove(tarea);
            await db.SaveChangesAsync();

            return Results.Ok(new
            {
                mensaje = "Tarea eliminada correctamente"
            });
        });

        // CONSULTAR USUARIOS PARA FORMULARIOS
        app.MapGet("/api/usuarios/opciones",
            async (ApplicationDbContext db) =>
        {
            return Results.Ok(await db.Usuarios
                .AsNoTracking()
                .Where(u => u.Estado == true)
                .Select(u => new
                {
                    u.IdUsuario,
                    u.NombreCompleto
                })
                .ToListAsync());
        }).RequireAuthorization();

        // CONSULTAR PROYECTOS PARA FORMULARIOS
        app.MapGet("/api/proyectos/opciones",
            async (ApplicationDbContext db) =>
        {
            return Results.Ok(await db.Proyectos
                .AsNoTracking()
                .Select(p => new
                {
                    p.IdProyecto,
                    p.NombreProyecto
                })
                .ToListAsync());
        }).RequireAuthorization();
    }

    private static async Task<string?> Validar(
        TareaRequest request,
        ApplicationDbContext db)
    {
        if (string.IsNullOrWhiteSpace(request.Titulo))
            return "El título es obligatorio.";

        if (request.Titulo.Length > 150)
            return "El título no puede superar 150 caracteres.";

        if (!new[] { "Alta", "Media", "Baja" }
                .Contains(request.Prioridad))
            return "Prioridad no válida.";

        if (!new[] {
            "Pendiente", "En Progreso", "Completada"
        }.Contains(request.Estado))
            return "Estado no válido.";

        if (!await db.Usuarios.AnyAsync(
                u => u.IdUsuario == request.IdUsuarioAsignado))
            return "El responsable no existe.";

        if (!await db.Proyectos.AnyAsync(
                p => p.IdProyecto == request.IdProyecto))
            return "El proyecto no existe.";

        return null;
    }
}