using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;
using Backend.Models;

namespace Backend.Data
{
    public class ApplicationDbContext : IdentityDbContext<ApplicationUser>
    {
        public DbSet<Payment> Payments { get; set; }

        public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options)
            : base(options)
        {
        }

        protected override void OnModelCreating(ModelBuilder builder)
        {
            base.OnModelCreating(builder);
            var employee = new ApplicationUser
            {
                Id = "employee1",
                UserName = "employee1",
                NormalizedUserName = "EMPLOYEE1",
                Email = "employee1@bank.com",
                NormalizedEmail = "EMPLOYEE1@BANK.COM",
                EmailConfirmed = false,
                FullName = "Bank Employee",
                IdNumber = "EMP123456789",
                AccountNumber = "0000000000",
                Role = "Employee",
                PasswordHash = "AQAAAAIAAYagAAAAECPzmHdaJRayfVJ+tVv9TSB1vntM+wb6pFCMS/FcQ4aMQBJeYkqayXpjvvt5+6A3cw==",
                SecurityStamp = "STATIC-SECURITY-STAMP-EMPLOYEE1",
                ConcurrencyStamp = "d7f8e3a4-5b6c-4d7e-8f9a-0b1c2d3e4f5a",
                PhoneNumberConfirmed = false,
                TwoFactorEnabled = false,
                LockoutEnabled = false,
                AccessFailedCount = 0
            };
            builder.Entity<ApplicationUser>().HasData(employee);
        }
    }
}