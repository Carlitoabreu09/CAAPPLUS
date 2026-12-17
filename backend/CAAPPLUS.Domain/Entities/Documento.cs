using System;
using System.Collections.Generic;

namespace CAAPPLUS.Domain.Entities;

public partial class Documento
{
    public int IdDocumento { get; set; }

    public string NombreDocumento { get; set; } = null!;

    public string? Descripcion { get; set; }

    public string? RutaArchivo { get; set; }

    public DateTime? FechaCarga { get; set; }

    public int IdUsuario { get; set; }

    public virtual Usuario IdUsuarioNavigation { get; set; } = null!;
}
