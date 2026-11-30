using SmartCampusAI.Models;

namespace SmartCampusAI.Services
{
    public class AttendanceService
    {
        public List<StudentAttendance> GetStudentAttendance()
        {
            return new List<StudentAttendance>
            {
                new StudentAttendance
                {
                    CourseCode = "CSE301",
                    Subject = "Operating Systems",
                    Faculty = "Dr. Sharma",
                    AttendedClasses = 46,
                    TotalClasses = 50
                },

                new StudentAttendance
                {
                    CourseCode = "CSE302",
                    Subject = "DBMS",
                    Faculty = "Prof. Singh",
                    AttendedClasses = 38,
                    TotalClasses = 50
                },

                new StudentAttendance
                {
                    CourseCode = "CSE303",
                    Subject = "Computer Networks",
                    Faculty = "Dr. Verma",
                    AttendedClasses = 32,
                    TotalClasses = 50
                },

                new StudentAttendance
                {
                    CourseCode = "CSE304",
                    Subject = "Software Engineering",
                    Faculty = "Prof. Mehta",
                    AttendedClasses = 47,
                    TotalClasses = 50
                },

                new StudentAttendance
                {
                    CourseCode = "CSE305",
                    Subject = "Cloud Computing",
                    Faculty = "Dr. Gupta",
                    AttendedClasses = 42,
                    TotalClasses = 50
                }
            };
        }

        public double GetOverallAttendance()
        {
            var attendance = GetStudentAttendance();

            var totalAttended =
                attendance.Sum(a => a.AttendedClasses);

            var totalClasses =
                attendance.Sum(a => a.TotalClasses);

            if (totalClasses == 0)
                return 0;

            return Math.Round(
                (double)totalAttended / totalClasses * 100,
                2);
        }
    }
}