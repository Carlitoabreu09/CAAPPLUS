using System;
using System.Collections.Generic;

namespace CAAPPLUS.Domain.Entities;

public partial class Notificacione
{
    public int IdNotificacion { get; set; }

    public string? Titulo { get; set; }

    public string? Mensaje { get; set; }

    public bool? Leida { get; set; }

    public DateTime? FechaCreacion { get; set; }

    public int IdUsuario { get; set; }

    public virtual Usuario IdUsuarioNavigation { get; set; } = null!;
}
