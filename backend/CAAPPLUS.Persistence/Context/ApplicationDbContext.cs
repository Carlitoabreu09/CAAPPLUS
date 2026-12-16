using Microsoft.EntityFrameworkCore;
using CAAPPLUS.Domain.Entities;

namespace CAAPPLUS.Persistence.Context;

public class ApplicationDbContext : DbContext
{
    public ApplicationDbContext(
        DbContextOptions<ApplicationDbContext> options)
        : base(options)
    {
    }

    public DbSet<Usuario> Usuarios { get; set; }

    public DbSet<Rol> Roles { get; set; }

    public DbSet<Proyecto> Proyectos { get; set; }

    public DbSet<Tarea> Tareas { get; set; }

    public DbSet<Documento> Documentos { get; set; }

    public DbSet<Mensaje> Mensajes { get; set; }

    public DbSet<Notificacion> Notificaciones { get; set; }

    public DbSet<Reporte> Reportes { get; set; }
}