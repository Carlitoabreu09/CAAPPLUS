using CAAPPLUS.API.Services;
using CAAPPLUS.Domain.Entities;
using CAAPPLUS.Persistence.Context;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;

namespace CAAPPLUS.API.Endpoints;

public static class AuthEndpoints
{
    public record LoginRequest(
        string Correo,
        string Password
    );

    public static void MapAuthEndpoints(
        this WebApplication app)
    {
        var grupo = app.MapGroup("/api/auth");

        grupo.MapPost("/login", async (
            LoginRequest request,
            ApplicationDbContext db,
            IPasswordHasher<Usuario> passwordHasher,
            TokenService tokenService) =>
        {
            if (string.IsNullOrWhiteSpace(request.Correo) ||
                string.IsNullOrWhiteSpace(request.Password))
            {
                return Results.BadRequest(new
                {
                    mensaje = "Correo y contraseña obligatorios."
                });
            }

            var correo = request.Correo.Trim();

            var usuario = await db.Usuarios
                .Include(u => u.IdRolNavigation)
                .FirstOrDefaultAsync(
                    u => u.CorreoElectronico == correo);

            if (usuario == null || usuario.Estado != true)
            {
                return Results.Unauthorized();
            }

            var resultado = passwordHasher
                .VerifyHashedPassword(
                    usuario,
                    usuario.PasswordHash,
                    request.Password);

            if (resultado == PasswordVerificationResult.Failed)
            {
                return Results.Unauthorized();
            }

            if (resultado ==
                PasswordVerificationResult.SuccessRehashNeeded)
            {
                usuario.PasswordHash = passwordHasher
                    .HashPassword(usuario, request.Password);

                await db.SaveChangesAsync();
            }

            string rol = usuario.IdRolNavigation.NombreRol;

            string token = tokenService.GenerarToken(
                usuario,
                rol);

            return Results.Ok(new
            {
                mensaje = "Autenticación correcta",
                token,
                usuario = new
                {
                    usuario.IdUsuario,
                    usuario.NombreCompleto,
                    usuario.CorreoElectronico,
                    rol
                }
            });
        });

        grupo.MapGet("/perfil", (
            System.Security.Claims.ClaimsPrincipal user) =>
        {
            return Results.Ok(new
            {
                idUsuario = user.FindFirst(
                    System.Security.Claims.ClaimTypes
                        .NameIdentifier)?.Value,

                nombre = user.Identity?.Name,

                correo = user.FindFirst(
                    System.Security.Claims.ClaimTypes
                        .Email)?.Value,

                rol = user.FindFirst(
                    System.Security.Claims.ClaimTypes
                        .Role)?.Value
            });
        })
        .RequireAuthorization();
    }
}