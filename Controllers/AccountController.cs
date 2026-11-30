using Microsoft.AspNetCore.Mvc;

namespace SmartCampusAI.Controllers
{
    public class AccountController : Controller
    {
        // Login Page
        public IActionResult Login()
        {
            return View();
        }

        public IActionResult UserLogin() => RedirectToAction(nameof(Login));

        public IActionResult AdminLogin() => RedirectToAction(nameof(Login));

        // Student Login
        [HttpPost]
        public IActionResult StudentLogin(string Email, string Password)
        {
            if (Email == "student@college.com" && Password == "1234")
            {
                return RedirectToAction("UserDashboard");
            }

            ViewBag.Error = "Invalid student credentials.";
            return View("Login");
        }

        // Admin Login
        [HttpPost]
        public IActionResult AdminLogin(string Username, string Password)
        {
            if (Username == "admin" && Password == "admin123")
            {
                return RedirectToAction("AdminDashboard");
            }

            ViewBag.Error = "Invalid admin credentials.";
            return View("Login");
        }

        public IActionResult UserDashboard()
        {
            return View();
        }

        public IActionResult AdminDashboard()
        {
            return View();
        }
        public IActionResult Courses()
{
    return View();
}
public IActionResult Admissions()
{
    return View();
}

public IActionResult Placements()
{
    return View();
}
public IActionResult ManageUsers()
{
    return View();
}

public IActionResult ManageCourses()
{
    return View();
}

public IActionResult ManageFAQs()
{
    return View();
}

public IActionResult Analytics()
{
    return View();
}
public IActionResult Profile()
{
    return View();
}
public IActionResult AdminProfile()
{
    return View();
}
public IActionResult AdminSettings()
{
    return View();
}
public IActionResult StudentProfile()
{
    return View();
}
public IActionResult MyCourses()
{
    return View();
}
public IActionResult Attendance()
{
    return View();
}
public IActionResult Results()
{
    return View();
}
public IActionResult Assignments()
{
    return View();
}
public IActionResult Timetable()
{
    return View();
}
public IActionResult Fees()
{
    return View();
}
public IActionResult Settings()
{
    return View();
}
    }
}
