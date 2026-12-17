using CAAPPLUS.Domain.Entities;
using CAAPPLUS.Persistence.Context;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;

namespace CAAPPLUS.API.Services;

public static class DevPasswordSetup
{
    public static async Task EjecutarAsync(
        IServiceProvider services)
    {
        using var scope = services.CreateScope();

        var db = scope.ServiceProvider
            .GetRequiredService<ApplicationDbContext>();

        var hasher = scope.ServiceProvider
            .GetRequiredService<IPasswordHasher<Usuario>>();

        Console.Write("Correo del usuario existente: ");
        var correo = Console.ReadLine()?.Trim();

        if (string.IsNullOrWhiteSpace(correo))
        {
            Console.WriteLine("Correo obligatorio.");
            return;
        }

        var usuario = await db.Usuarios
            .FirstOrDefaultAsync(
                u => u.CorreoElectronico == correo);

        if (usuario == null)
        {
            Console.WriteLine("Usuario no encontrado.");
            return;
        }

        Console.Write("Nueva contraseña: ");

        var password = LeerPassword();

        if (password.Length < 12)
        {
            Console.WriteLine(
                "La contraseña debe tener al menos 12 caracteres.");
            return;
        }

        usuario.PasswordHash =
            hasher.HashPassword(usuario, password);

        await db.SaveChangesAsync();

        Console.WriteLine(
            "Contraseña actualizada correctamente.");
    }

    private static string LeerPassword()
    {
        var caracteres = new List<char>();

        while (true)
        {
            var tecla = Console.ReadKey(intercept: true);

            if (tecla.Key == ConsoleKey.Enter)
            {
                Console.WriteLine();
                break;
            }

            if (tecla.Key == ConsoleKey.Backspace)
            {
                if (caracteres.Count > 0)
                    caracteres.RemoveAt(caracteres.Count - 1);

                continue;
            }

            if (!char.IsControl(tecla.KeyChar))
                caracteres.Add(tecla.KeyChar);
        }

        return new string(caracteres.ToArray());
    }
}