using System;
using System.Collections.Generic;

namespace CAAPPLUS.Domain.Entities;

public partial class ComentariosTarea
{
    public int IdComentario { get; set; }

    public string? Comentario { get; set; }

    public DateTime? FechaComentario { get; set; }

    public int IdTarea { get; set; }

    public int IdUsuario { get; set; }

    public virtual Tarea IdTareaNavigation { get; set; } = null!;

    public virtual Usuario IdUsuarioNavigation { get; set; } = null!;
}
