using SmartCampusAI.Models;

namespace SmartCampusAI.Services
{
    public interface ISmartCampusContextService
    {
        List<StudentCourse> GetStudentCourses();

        SmartCampusContext GetContext(
            SmartCampusModule module,
            string operation);
    }
}