using System;
using System.Collections.Generic;

namespace CAAPPLUS.Domain.Entities;

public partial class Tarea
{
    public int IdTarea { get; set; }

    public string Titulo { get; set; } = null!;

    public string? Descripcion { get; set; }

    public string Prioridad { get; set; } = null!;

    public string Estado { get; set; } = null!;

    public DateTime? FechaCreacion { get; set; }

    public DateTime? FechaLimite { get; set; }

    public int IdUsuarioAsignado { get; set; }

    public int IdProyecto { get; set; }

    public virtual ICollection<ComentariosTarea> ComentariosTareas { get; set; } = new List<ComentariosTarea>();

    public virtual ICollection<HistorialTarea> HistorialTareas { get; set; } = new List<HistorialTarea>();

    public virtual Proyecto IdProyectoNavigation { get; set; } = null!;

    public virtual Usuario IdUsuarioAsignadoNavigation { get; set; } = null!;
}
