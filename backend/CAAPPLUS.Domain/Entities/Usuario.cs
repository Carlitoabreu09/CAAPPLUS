using System;
using System.Collections.Generic;

namespace CAAPPLUS.Domain.Entities;

public partial class Usuario
{
    public int IdUsuario { get; set; }

    public string NombreCompleto { get; set; } = null!;

    public string CorreoElectronico { get; set; } = null!;

    public string PasswordHash { get; set; } = null!;

    public string? Telefono { get; set; }

    public bool Estado { get; set; }

    public DateTime FechaRegistro { get; set; }

    public int IdRol { get; set; }

    public virtual ICollection<ComentariosTarea> ComentariosTareas { get; set; } = new List<ComentariosTarea>();

    public virtual ICollection<Documento> Documentos { get; set; } = new List<Documento>();

    public virtual ICollection<HistorialTarea> HistorialTareas { get; set; } = new List<HistorialTarea>();

    public virtual Role IdRolNavigation { get; set; } = null!;

    public virtual ICollection<Mensaje> MensajeIdDestinatarioNavigations { get; set; } = new List<Mensaje>();

    public virtual ICollection<Mensaje> MensajeIdRemitenteNavigations { get; set; } = new List<Mensaje>();

    public virtual ICollection<Notificacione> Notificaciones { get; set; } = new List<Notificacione>();

    public virtual ICollection<Reporte> Reportes { get; set; } = new List<Reporte>();

    public virtual ICollection<Tarea> Tareas { get; set; } = new List<Tarea>();
}
