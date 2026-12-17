using System;
using System.Collections.Generic;

namespace CAAPPLUS.Domain.Entities;

public partial class HistorialTarea
{
    public int IdHistorial { get; set; }

    public string? EstadoAnterior { get; set; }

    public string? EstadoNuevo { get; set; }

    public DateTime? FechaCambio { get; set; }

    public int IdTarea { get; set; }

    public int IdUsuario { get; set; }

    public virtual Tarea IdTareaNavigation { get; set; } = null!;

    public virtual Usuario IdUsuarioNavigation { get; set; } = null!;
}
