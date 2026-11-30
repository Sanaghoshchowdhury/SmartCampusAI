using SmartCampusAI.Models;

namespace SmartCampusAI.Services
{
    public class AssignmentService
    {
        public List<StudentAssignment> GetStudentAssignments()
        {
            return new List<StudentAssignment>
            {
                new StudentAssignment
                {
                    Subject = "Operating Systems",
                    Assignment = "Process Scheduling Report",
                    DueDate = DateTime.Today.AddDays(3),
                    Priority = "High",
                    Status = "Pending"
                },

                new StudentAssignment
                {
                    Subject = "DBMS",
                    Assignment = "Normalization Assignment",
                    DueDate = DateTime.Today.AddDays(1),
                    Priority = "Medium",
                    Status = "Submitted"
                },

                new StudentAssignment
                {
                    Subject = "Computer Networks",
                    Assignment = "OSI Model Report",
                    DueDate = DateTime.Today.AddDays(-2),
                    Priority = "High",
                    Status = "Overdue"
                },

                new StudentAssignment
                {
                    Subject = "Cloud Computing",
                    Assignment = "AWS Deployment Exercise",
                    DueDate = DateTime.Today.AddDays(6),
                    Priority = "Low",
                    Status = "Submitted"
                }
            };
        }
        public StudentAssignment? GetNextAssignment()
{
    var assignments = GetStudentAssignments();

    return assignments
        .Where(a => a.Status != "Submitted" && a.DueDate.Date >= DateTime.Today)
        .OrderBy(a => a.DueDate)
        .FirstOrDefault();
}
    }
}
