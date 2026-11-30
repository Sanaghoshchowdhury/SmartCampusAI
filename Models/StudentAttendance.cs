namespace SmartCampusAI.Models
{
    public class StudentAttendance
    {
        public string CourseCode { get; set; } = string.Empty;

        public string Subject { get; set; } = string.Empty;

        public string Faculty { get; set; } = string.Empty;

        public int AttendedClasses { get; set; }

        public int TotalClasses { get; set; }

        public double Percentage =>
            TotalClasses > 0
                ? Math.Round(
                    (double)AttendedClasses / TotalClasses * 100,
                    2)
                : 0;

        public string Status
        {
            get
            {
                if (Percentage >= 90)
                    return "Excellent";

                if (Percentage >= 75)
                    return "Good";

                return "Low";
            }
        }
    }
}