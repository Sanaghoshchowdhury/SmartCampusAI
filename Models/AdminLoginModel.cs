using System.ComponentModel.DataAnnotations;

namespace SmartCampusAI.Models
{
    public class AdminLoginModel
    {
        [Required]
        public string Username { get; set; } = string.Empty;

        [Required]
        public string Password { get; set; } = string.Empty;
    }
}