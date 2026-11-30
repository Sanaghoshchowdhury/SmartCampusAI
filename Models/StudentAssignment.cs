namespace SmartCampusAI.Models
{
    public class StudentAssignment
    {
        public string Subject { get; set; } = string.Empty;

        public string Assignment { get; set; } = string.Empty;

        public DateTime DueDate { get; set; }

        public string Priority { get; set; } = string.Empty;

        public string Status { get; set; } = string.Empty;
    }
}