using Microsoft.EntityFrameworkCore;
using CAAPPLUS.Persistence.Context;
using Scalar.AspNetCore;
using CAAPPLUS.API.Endpoints;
using System.Security.Claims;
using System.Text;
using CAAPPLUS.API.Services;
using CAAPPLUS.Domain.Entities;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.Identity;
using Microsoft.IdentityModel.Tokens;

var builder = WebApplication.CreateBuilder(args);

var connectionString = builder.Configuration
    .GetConnectionString("DefaultConnection")
    ?? throw new InvalidOperationException(
        "No se encontró la conexión DefaultConnection.");

// 1. Servicios del contenedor (una sola vez)
builder.Services.AddDbContext<ApplicationDbContext>(options =>
    options.UseSqlServer(connectionString));

builder.Services.AddOpenApi();
builder.Services.AddCors(options =>
{
    options.AddPolicy("ReactApp", policy =>
    {
        policy
            .WithOrigins(
                "http://localhost:5173",
                "http://localhost:5174"
            )
            .AllowAnyHeader()
            .AllowAnyMethod();
    });
});

builder.Services.AddScoped<TokenService>();

builder.Services.AddScoped<
    IPasswordHasher<Usuario>,
    PasswordHasher<Usuario>>();


var jwtKey = builder.Configuration["Jwt:Key"]
    ?? throw new InvalidOperationException(
        "Falta la clave JWT.");

var jwtIssuer = builder.Configuration["Jwt:Issuer"]
    ?? throw new InvalidOperationException(
        "Falta el emisor JWT.");

var jwtAudience = builder.Configuration["Jwt:Audience"]
    ?? throw new InvalidOperationException(
        "Falta la audiencia JWT.");

builder.Services
    .AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
    .AddJwtBearer(options =>
    {
        options.MapInboundClaims = true;

        options.TokenValidationParameters =
            new TokenValidationParameters
            {
                ValidateIssuer = true,
                ValidateAudience = true,
                ValidateLifetime = true,
                ValidateIssuerSigningKey = true,

                ValidIssuer = jwtIssuer,
                ValidAudience = jwtAudience,

                IssuerSigningKey =
                    new SymmetricSecurityKey(
                        Encoding.UTF8.GetBytes(jwtKey)),

                ClockSkew = TimeSpan.Zero,

                NameClaimType = ClaimTypes.Name,
                RoleClaimType = ClaimTypes.Role
            };
    });

builder.Services.AddAuthorization();


var app = builder.Build();
if (args.Contains("--set-password"))
{
    if (!app.Environment.IsDevelopment())
    {
        throw new InvalidOperationException(
            "Esta operación solo está disponible en desarrollo.");
    }

    await DevPasswordSetup.EjecutarAsync(app.Services);
    return;
}

// 2. Pipeline HTTP
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
    app.MapScalarApiReference();
}

app.UseHttpsRedirection();
app.UseDefaultFiles();
app.UseStaticFiles();
app.UseCors("ReactApp");
app.UseAuthentication();
app.UseAuthorization();

// 3. Endpoints
var summaries = new[]
{
    "Freezing", "Bracing", "Chilly", "Cool", "Mild", "Warm", "Balmy", "Hot", "Sweltering", "Scorching"
};

app.MapGet("/weatherforecast", () =>
{
    var forecast = Enumerable.Range(1, 5).Select(index =>
        new WeatherForecast
        (
            DateOnly.FromDateTime(DateTime.Now.AddDays(index)),
            Random.Shared.Next(-20, 55),
            summaries[Random.Shared.Next(summaries.Length)]
        ))
        .ToArray();
    return forecast;
})
.WithName("GetWeatherForecast");

app.MapGet("/api/database/test", async (
    ApplicationDbContext db) =>
{
    if (!app.Environment.IsDevelopment())
    {
        return Results.NotFound();
    }

    try
    {
        // Verificar disponibilidad de SQL Server.
        bool conectado = await db.Database.CanConnectAsync();

        if (!conectado)
        {
            return Results.Problem(
                "No se pudo establecer la conexión con SQL Server.");
        }

        // Verificar que las tablas pueden consultarse.
        int usuarios = await db.Usuarios.CountAsync();
        int roles = await db.Roles.CountAsync();
        int proyectos = await db.Proyectos.CountAsync();
        int tareas = await db.Tareas.CountAsync();
        int documentos = await db.Documentos.CountAsync();
        int mensajes = await db.Mensajes.CountAsync();
        int notificaciones = await db.Notificaciones.CountAsync();
        int reportes = await db.Reportes.CountAsync();
        int comentarios = await db.ComentariosTareas.CountAsync();
        int historial = await db.HistorialTareas.CountAsync();

        return Results.Ok(new
        {
            proyecto = "CAAP PLUS",
            baseDatos = db.Database.GetDbConnection().Database,
            conexion = "Exitosa",
            consulta = "Correcta",

            
        });
    }
    catch (Exception ex)
    {
        app.Logger.LogError(
            ex,
            "Error al verificar la base de datos.");

        return Results.Problem(
            "No fue posible completar la prueba de base de datos. " +
            "Revisa los registros del servidor.");
    }
})
.WithName("TestDatabaseConnection");

app.MapGet("/api/salud", () =>
{
    return Results.Ok(new
    {
        proyecto = "CAAP PLUS",
        estado = "Activo",
        mensaje = "Backend funcionando correctamente"
    });
});
app.MapTareasEndpoints();
app.MapAuthEndpoints();
app.MapFallbackToFile("index.html");
app.Run();

record WeatherForecast(DateOnly Date, int TemperatureC, string? Summary)
{
    public int TemperatureF => 32 + (int)(TemperatureC / 0.5556);
}
