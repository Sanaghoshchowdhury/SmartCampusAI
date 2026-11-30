using SmartCampusAI.Models;

namespace SmartCampusAI.Services
{
    public class StudentCourseService
    {
        public List<StudentCourse> GetStudentCourses()
        {
            return new List<StudentCourse>
            {
                new StudentCourse
                {
                    CourseCode = "CSE301",
                    CourseName = "Operating Systems",
                    Faculty = "Dr. Sharma",
                    Credits = 4
                },

                new StudentCourse
                {
                    CourseCode = "CSE302",
                    CourseName = "Database Management System",
                    Faculty = "Prof. Singh",
                    Credits = 4
                },

                new StudentCourse
                {
                    CourseCode = "CSE303",
                    CourseName = "Computer Networks",
                    Faculty = "Dr. Verma",
                    Credits = 3
                },

                new StudentCourse
                {
                    CourseCode = "CSE304",
                    CourseName = "Software Engineering",
                    Faculty = "Prof. Mehta",
                    Credits = 3
                },

                new StudentCourse
                {
                    CourseCode = "CSE305",
                    CourseName = "Cloud Computing",
                    Faculty = "Dr. Gupta",
                    Credits = 4
                }
            };
        }
    }
}