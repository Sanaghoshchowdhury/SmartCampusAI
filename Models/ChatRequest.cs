namespace SmartCampusAI.Models
{
    public class ChatRequest
{
    public string Message { get; set; } = "";

    public string ChatScope { get; set; } = "student";

    public List<ChatMessage> History { get; set; } = new();
}
}
