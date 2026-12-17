using System;
using System.Collections.Generic;

namespace CAAPPLUS.Domain.Entities;

public partial class Reporte
{
    public int IdReporte { get; set; }

    public string? NombreReporte { get; set; }

    public string? TipoReporte { get; set; }

    public DateTime? FechaGeneracion { get; set; }

    public int GeneradoPor { get; set; }

    public virtual Usuario GeneradoPorNavigation { get; set; } = null!;
}
