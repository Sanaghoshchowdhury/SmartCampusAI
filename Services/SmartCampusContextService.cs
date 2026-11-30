using SmartCampusAI.Models;

namespace SmartCampusAI.Services
{
    public class SmartCampusContextService : ISmartCampusContextService
    {
        private readonly StudentCourseService _studentCourseService;
private readonly AttendanceService _attendanceService;
private readonly TimetableService _timetableService;
private readonly AssignmentService _assignmentService;

        public SmartCampusContextService(
    StudentCourseService studentCourseService,
    AttendanceService attendanceService,
    TimetableService timetableService,
    AssignmentService assignmentService)
{
    _studentCourseService = studentCourseService;
    _attendanceService = attendanceService;
    _timetableService = timetableService;
    _assignmentService = assignmentService;
}

        public List<StudentCourse> GetStudentCourses()
        {
            return _studentCourseService.GetStudentCourses();
        }
        public SmartCampusContext GetContext(
    SmartCampusModule module,
    string operation)
{
    switch (module)
    {
        case SmartCampusModule.Courses:

            var courses = GetStudentCourses();

            var courseContext = courses.Any()
                ? string.Join(
                    "\n",
                    courses.Select(c =>
                        $"- {c.CourseCode}: {c.CourseName} | Faculty: {c.Faculty} | Credits: {c.Credits}"
                    )
                )
                : "No course information is currently available.";

            return new SmartCampusContext
            {
                Module = SmartCampusModule.Courses,
                Context = courseContext
            };
case SmartCampusModule.Attendance:

    var attendance = _attendanceService.GetStudentAttendance();

    var attendanceContext = attendance.Any()
        ? string.Join(
            "\n",
            attendance.Select(a =>
                $"- {a.CourseCode}: {a.Subject} | Faculty: {a.Faculty} | " +
                $"Attended: {a.AttendedClasses}/{a.TotalClasses} | " +
                $"Percentage: {a.Percentage}% | Status: {a.Status}"
            )
        )
        : "No attendance information is currently available.";

    var overallAttendance =
        _attendanceService.GetOverallAttendance();

    attendanceContext +=
        $"\nOverall Attendance: {overallAttendance}%";

    attendanceContext +=
        "\nMinimum Required Attendance: 75%";

    return new SmartCampusContext
    {
        Module = SmartCampusModule.Attendance,
        Context = attendanceContext
    };
    case SmartCampusModule.Timetable:

    var timetable = _timetableService.GetStudentTimetable();

    var timetableContext = timetable.Any()
        ? string.Join(
            "\n",
            timetable.Select(t =>
                $"- {t.Day} | {t.Time} | {t.Subject} | Faculty: {t.Faculty}"
            )
        )
        : "No timetable information is currently available.";

    return new SmartCampusContext
    {
        Module = SmartCampusModule.Timetable,
        Context = timetableContext
    };
case SmartCampusModule.Assignments:

    var assignments = _assignmentService.GetStudentAssignments();
    var today = DateTime.Today;
    assignments = operation?.Trim().ToLowerInvariant() switch
    {
        "pending" => assignments.Where(a => !a.Status.Equals("Submitted", StringComparison.OrdinalIgnoreCase)).ToList(),
        "nextdeadline" => assignments.Where(a => !a.Status.Equals("Submitted", StringComparison.OrdinalIgnoreCase) && a.DueDate.Date >= today)
            .OrderBy(a => a.DueDate).Take(1).ToList(),
        "duethisweek" => assignments.Where(a => !a.Status.Equals("Submitted", StringComparison.OrdinalIgnoreCase)
            && a.DueDate.Date >= today && a.DueDate.Date <= today.AddDays(7)).ToList(),
        "overdue" => assignments.Where(a => !a.Status.Equals("Submitted", StringComparison.OrdinalIgnoreCase)
            && (a.Status.Equals("Overdue", StringComparison.OrdinalIgnoreCase) || a.DueDate.Date < today)).ToList(),
        _ => assignments
    };

    var assignmentContext = assignments.Any()
        ? string.Join(
            "\n",
            assignments.Select(a =>
                $"- {a.Subject}: {a.Assignment} | " +
                $"Due Date: {a.DueDate:dd MMM yyyy} | " +
                $"Priority: {a.Priority} | " +
                $"Status: {a.Status}"
            )
        )
        : "No assignment information is currently available.";

    return new SmartCampusContext
    {
        Module = SmartCampusModule.Assignments,
        Context = assignmentContext
    };        default:

            return new SmartCampusContext
            {
                Module = SmartCampusModule.None,
                Context = "No SmartCampus information is currently available for this request."
            };
    }
}
    }
}
