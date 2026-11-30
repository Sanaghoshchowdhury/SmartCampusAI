using SmartCampusAI.Services;
var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllersWithViews();

builder.Services.AddHttpClient<SmartCampusAI.Services.ChatbotService>();
builder.Services.AddScoped<ISmartCampusContextService, SmartCampusContextService>();
builder.Services.AddSingleton<SmartCampusAI.Services.StudentCourseService>();
builder.Services.AddScoped<AttendanceService>();
builder.Services.AddScoped<TimetableService>();
builder.Services.AddScoped<AssignmentService>();

var app = builder.Build();

// Configure the HTTP request pipeline.
if (!app.Environment.IsDevelopment())
{
    app.UseExceptionHandler("/Home/Error");
    // The default HSTS value is 30 days. You may want to change this for production scenarios, see https://aka.ms/aspnetcore-hsts.
    app.UseHsts();
}

app.UseHttpsRedirection();
app.UseRouting();

app.UseAuthorization();

app.MapStaticAssets();
app.MapControllers();

app.MapControllerRoute(
    name: "default",
    pattern: "{controller=Home}/{action=Index}/{id?}")
    .WithStaticAssets();


app.Run();
