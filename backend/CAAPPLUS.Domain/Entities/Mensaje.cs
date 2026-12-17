using System;
using System.Collections.Generic;

namespace CAAPPLUS.Domain.Entities;

public partial class Mensaje
{
    public int IdMensaje { get; set; }

    public string? Asunto { get; set; }

    public string? Contenido { get; set; }

    public DateTime? FechaEnvio { get; set; }

    public int IdRemitente { get; set; }

    public int IdDestinatario { get; set; }

    public virtual Usuario IdDestinatarioNavigation { get; set; } = null!;

    public virtual Usuario IdRemitenteNavigation { get; set; } = null!;
}
