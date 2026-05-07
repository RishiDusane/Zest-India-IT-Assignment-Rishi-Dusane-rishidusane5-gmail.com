# Student Management System - ASP.NET Core Web API

This is a functional ASP.NET Core 8 Web API for managing student records. It demonstrates layered architecture using folders, JWT Authentication, Global Exception Handling, and Serilog logging.

## Features
- **CRUD Operations:** Manage Students (Add, Update, Delete, Get).
- **Authentication:** JWT Bearer Token based user registration and login.
- **Database:** Entity Framework Core with SQL Server LocalDB.
- **Logging:** Console and File logging using Serilog.
- **Error Handling:** Global custom exception handling middleware.
- **Documentation:** Swagger UI with JWT Bearer support.

## Tech Stack
- .NET 8.0
- Entity Framework Core 8
- SQL Server (LocalDB)
- Serilog
- BCrypt.Net

## Architecture
The application uses a simple layered architecture organized into folders:
- `Controllers/`: API endpoints.
- `Services/`: Business logic layer.
- `Repositories/`: Data access logic.
- `Models/`: Database entities.
- `DTOs/`: Data Transfer Objects for API requests/responses.
- `Data/`: EF Core `DbContext`.
- `Middleware/`: Custom exception handler.

## Setup Instructions

1. **Prerequisites:**
   - Visual Studio 2022 or .NET 8 SDK.
   - SQL Server LocalDB (comes with Visual Studio).

2. **Open the Project:**
   - Extract the ZIP file.
   - Open `StudentManagementSystem.sln` in Visual Studio 2022.

3. **Database Configuration:**
   - The application is pre-configured to use `(localdb)\MSSQLLocalDB` in `appsettings.json`.
   - EF Core migrations are already generated. When you run the application, you can run `Update-Database` in the Package Manager Console if needed, but it should also work if you just use EF Core tools `dotnet ef database update`.

4. **Running the Application:**
   - Set `StudentManagementSystem.Api` as the startup project.
   - Press `F5` to run.
   - The Swagger UI will launch automatically in your browser.

## Testing with Swagger

1. **Register a User:**
   - Expand the `POST /api/Auth/register` endpoint.
   - Click "Try it out" and provide a username and password. Execute.

2. **Login:**
   - Expand the `POST /api/Auth/login` endpoint.
   - Use the same credentials to log in.
   - Copy the `token` from the response body.

3. **Authorize Swagger:**
   - Scroll to the top of the Swagger page and click the "Authorize" button.
   - Paste the token into the Value field and click "Authorize".

4. **Test Student Endpoints:**
   - Now you can test the `StudentsController` endpoints (`GET`, `POST`, `PUT`, `DELETE`).

## Logging
Logs are written to the console and to rolling log files in the `Logs/` directory inside the project folder.
