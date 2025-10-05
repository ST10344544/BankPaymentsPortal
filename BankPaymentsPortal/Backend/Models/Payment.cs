namespace Backend.Models
{
    public class Payment
    {
        public int Id { get; set; }
        public string Amount { get; set; }
        public string Currency { get; set; }
        public string Provider { get; set; }
        public string PayeeAccount { get; set; }
        public string SwiftCode { get; set; }
        public string? Status { get; set; } 
        public string? CustomerId { get; set; } 
        public ApplicationUser? Customer { get; set; } 
    }
}