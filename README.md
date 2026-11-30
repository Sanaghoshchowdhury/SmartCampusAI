# SmartCampusAI

SmartCampusAI is an ASP.NET Core MVC campus portal prototype that brings student services and campus administration into one interface. The project includes student dashboard pages for courses, attendance, timetable, assignments, results and fees, along with admin pages for users, courses, FAQs and analytics. A campus question and answer assistant is included as a separate feature.

## Run locally

Requires the .NET 10 SDK.

```bash
dotnet restore
dotnet run
```

Open the local URL printed by `dotnet run` (the included HTTP launch profile uses `http://localhost:5062`). The landing page opens first. Select **Enter the portal** to reach the student/admin login screen.

## Demo accounts

These accounts are hard-coded for the classroom prototype; do not use them for a real deployment.

| Role | Username / email | Password |
| --- | --- | --- |
| Student | `student@college.com` | `1234` |
| Admin | `admin` | `admin123` |

## Project structure

- `Controllers/` — MVC routes and sign-in flow
- `Models/` — view and service data models
- `Services/` — campus data and assistant services
- `Views/` — Razor pages for the public site, student portal and admin portal
- `wwwroot/` — styles, scripts and bundled Bootstrap/jQuery assets

## Notes for the demo

The current project is a UI and workflow prototype. Dashboard figures are sample presentation data, authentication uses classroom demo credentials, and persistent storage is not configured. Explain these as planned next steps if asked about production readiness.
