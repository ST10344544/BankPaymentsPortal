using Microsoft.AspNetCore.Identity;

namespace Backend.Models
{
    public class ApplicationUser : IdentityUser
    {
        public required string FullName { get; set; }
        public required string IdNumber { get; set; }
        public required string AccountNumber { get; set; }
        public required string Role { get; set; }  
    }
}