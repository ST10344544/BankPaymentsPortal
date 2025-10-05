using System;
using System.Linq;
using System.Text.RegularExpressions;
using System.Threading.Tasks;
using Backend.Data;
using Backend.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging;

namespace Backend.Controllers
{
    [Authorize]
    [ApiController]
    [Route("api/[controller]")]
    public class PaymentsController : ControllerBase
    {
        private readonly ApplicationDbContext _context;
        private readonly ILogger<PaymentsController> _logger;

        public PaymentsController(ApplicationDbContext context, ILogger<PaymentsController> logger)
        {
            _context = context;
            _logger = logger;
        }

        [Authorize(Roles = "Customer")]
        [HttpPost]
        public async Task<IActionResult> CreatePayment([FromBody] Payment model)
        {
            _logger.LogInformation("Received payment request: {@Payment}", model);
            _logger.LogInformation("User claims: {@Claims}", User.Claims.Select(c => new { c.Type, c.Value }));

            if (!ModelState.IsValid)
            {
                var errors = ModelState.Values.SelectMany(v => v.Errors).Select(e => e.ErrorMessage);
                _logger.LogWarning("Model state invalid: {Errors}", string.Join(", ", errors));
                return BadRequest(new { message = "Invalid model state", errors });
            }

            if (!Regex.IsMatch(model.PayeeAccount, @"^\d{10}$"))
            {
                _logger.LogWarning("Invalid payee account: {PayeeAccount}", model.PayeeAccount);
                return BadRequest(new { message = "Payee account must be 10 digits" });
            }

            if (!Regex.IsMatch(model.SwiftCode, @"^[A-Z0-9]{8,11}$"))
            {
                _logger.LogWarning("Invalid SWIFT code: {SwiftCode}", model.SwiftCode);
                return BadRequest(new { message = "SWIFT code must be 8-11 alphanumeric characters" });
            }

            if (!Regex.IsMatch(model.Amount, @"^\d+(\.\d{1,2})?$"))
            {
                _logger.LogWarning("Invalid amount: {Amount}", model.Amount);
                return BadRequest(new { message = "Amount must be a valid number (e.g., 100 or 100.50)" });
            }

            model.Status = "Pending";
            model.CustomerId = User.FindFirst(System.Security.Claims.ClaimTypes.NameIdentifier)?.Value;
            if (string.IsNullOrEmpty(model.CustomerId))
            {
                _logger.LogWarning("Customer ID not found in claims");
                return Unauthorized(new { message = "Invalid user claims" });
            }

            _context.Payments.Add(model);
            await _context.SaveChangesAsync();
            _logger.LogInformation("Payment created successfully: {PaymentId}", model.Id);
            return Ok(new { message = "Payment created successfully" });
        }

        [Authorize(Roles = "Employee")]
        [HttpGet]
        public async Task<IActionResult> GetPendingPayments()
        {
            var payments = await _context.Payments
                .Where(p => p.Status == "Pending" || p.Status == "Verified")
                .Include(p => p.Customer)
                .ToListAsync();
            return Ok(payments);
        }

        [Authorize(Roles = "Employee")]
        [HttpPost("{id}/verify")]
        public async Task<IActionResult> VerifyPayment(int id)
        {
            var payment = await _context.Payments.FindAsync(id);
            if (payment == null || payment.Status != "Pending")
                return NotFound(new { message = "Payment not found or not pending" });

            payment.Status = "Verified";
            await _context.SaveChangesAsync();
            return Ok(new { message = "Payment verified" });
        }

        [Authorize(Roles = "Employee")]
        [HttpPost("{id}/submit")]
        public async Task<IActionResult> SubmitPayment(int id)
        {
            var payment = await _context.Payments.FindAsync(id);
            if (payment == null || payment.Status != "Verified")
                return NotFound(new { message = "Payment not found or not verified" });

            payment.Status = "Submitted";
            await _context.SaveChangesAsync();
            return Ok(new { message = "Payment submitted" });
        }
    }
}