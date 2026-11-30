using SmartCampusAI.Models;

namespace SmartCampusAI.Services
{
    public class TimetableService
    {
        public List<StudentTimetable> GetStudentTimetable()
        {
            return new List<StudentTimetable>
            {
                // ==============================
                // MONDAY
                // ==============================

                new StudentTimetable
                {
                    Day = "Monday",
                    Time = "9:00 - 10:00",
                    Subject = "Data Structures",
                    Faculty = "Prof. Sharma"
                },

                new StudentTimetable
                {
                    Day = "Monday",
                    Time = "10:00 - 11:00",
                    Subject = "Database",
                    Faculty = "Prof. Roy"
                },

                new StudentTimetable
                {
                    Day = "Monday",
                    Time = "12:00 - 1:00",
                    Subject = "Networks",
                    Faculty = "Prof. Singh"
                },

                new StudentTimetable
                {
                    Day = "Monday",
                    Time = "2:00 - 3:00",
                    Subject = "Software Engineering",
                    Faculty = "Prof. Das"
                },

                new StudentTimetable
                {
                    Day = "Monday",
                    Time = "3:00 - 4:00",
                    Subject = "AI Lab",
                    Faculty = "Prof. Mehta"
                },

                // ==============================
                // TUESDAY
                // ==============================

                new StudentTimetable
                {
                    Day = "Tuesday",
                    Time = "9:00 - 10:00",
                    Subject = "Database",
                    Faculty = "Prof. Roy"
                },

                new StudentTimetable
                {
                    Day = "Tuesday",
                    Time = "10:00 - 11:00",
                    Subject = "Data Structures",
                    Faculty = "Prof. Sharma"
                },

                new StudentTimetable
                {
                    Day = "Tuesday",
                    Time = "12:00 - 1:00",
                    Subject = "AI",
                    Faculty = "Prof. Mehta"
                },

                new StudentTimetable
                {
                    Day = "Tuesday",
                    Time = "2:00 - 3:00",
                    Subject = "Networks",
                    Faculty = "Prof. Singh"
                },

                new StudentTimetable
                {
                    Day = "Tuesday",
                    Time = "3:00 - 4:00",
                    Subject = "Software Engineering",
                    Faculty = "Prof. Das"
                },

                // ==============================
                // WEDNESDAY
                // ==============================

                new StudentTimetable
                {
                    Day = "Wednesday",
                    Time = "9:00 - 10:00",
                    Subject = "Networks",
                    Faculty = "Prof. Singh"
                },

                new StudentTimetable
                {
                    Day = "Wednesday",
                    Time = "10:00 - 11:00",
                    Subject = "Software Engineering",
                    Faculty = "Prof. Das"
                },

                new StudentTimetable
                {
                    Day = "Wednesday",
                    Time = "12:00 - 1:00",
                    Subject = "Data Structures",
                    Faculty = "Prof. Sharma"
                },

                new StudentTimetable
                {
                    Day = "Wednesday",
                    Time = "2:00 - 3:00",
                    Subject = "Database Lab",
                    Faculty = "Prof. Roy"
                },

                new StudentTimetable
                {
                    Day = "Wednesday",
                    Time = "3:00 - 4:00",
                    Subject = "Networks",
                    Faculty = "Prof. Singh"
                },

                // ==============================
                // THURSDAY
                // ==============================

                new StudentTimetable
                {
                    Day = "Thursday",
                    Time = "9:00 - 10:00",
                    Subject = "Software Engineering",
                    Faculty = "Prof. Das"
                },

                new StudentTimetable
                {
                    Day = "Thursday",
                    Time = "10:00 - 11:00",
                    Subject = "Database",
                    Faculty = "Prof. Roy"
                },

                new StudentTimetable
                {
                    Day = "Thursday",
                    Time = "12:00 - 1:00",
                    Subject = "Database",
                    Faculty = "Prof. Roy"
                },

                new StudentTimetable
                {
                    Day = "Thursday",
                    Time = "2:00 - 3:00",
                    Subject = "Data Structures",
                    Faculty = "Prof. Sharma"
                },

                new StudentTimetable
                {
                    Day = "Thursday",
                    Time = "3:00 - 4:00",
                    Subject = "Database",
                    Faculty = "Prof. Roy"
                },

                // ==============================
                // FRIDAY
                // ==============================

                new StudentTimetable
                {
                    Day = "Friday",
                    Time = "9:00 - 10:00",
                    Subject = "AI",
                    Faculty = "Prof. Mehta"
                },

                new StudentTimetable
                {
                    Day = "Friday",
                    Time = "10:00 - 11:00",
                    Subject = "Software Engineering",
                    Faculty = "Prof. Das"
                },

                new StudentTimetable
                {
                    Day = "Friday",
                    Time = "12:00 - 1:00",
                    Subject = "Software Engineering",
                    Faculty = "Prof. Das"
                },

                new StudentTimetable
                {
                    Day = "Friday",
                    Time = "2:00 - 3:00",
                    Subject = "AI Lab",
                    Faculty = "Prof. Mehta"
                },

                new StudentTimetable
                {
                    Day = "Friday",
                    Time = "3:00 - 4:00",
                    Subject = "Data Structures",
                    Faculty = "Prof. Sharma"
                },

                // ==============================
                // SATURDAY
                // ==============================

                new StudentTimetable
                {
                    Day = "Saturday",
                    Time = "9:00 - 10:00",
                    Subject = "Library",
                    Faculty = "Librarian"
                },

                new StudentTimetable
                {
                    Day = "Saturday",
                    Time = "10:00 - 11:00",
                    Subject = "Project",
                    Faculty = "Project Guide"
                },

                new StudentTimetable
                {
                    Day = "Saturday",
                    Time = "12:00 - 1:00",
                    Subject = "Seminar",
                    Faculty = "Prof. Das"
                },

                new StudentTimetable
                {
                    Day = "Saturday",
                    Time = "2:00 - 3:00",
                    Subject = "Sports",
                    Faculty = "Sports Dept."
                },

                new StudentTimetable
                {
                    Day = "Saturday",
                    Time = "3:00 - 4:00",
                    Subject = "Mentoring",
                    Faculty = "Mentor"
                }
            };
        }
    }
}