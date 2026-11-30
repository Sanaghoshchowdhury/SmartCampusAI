namespace SmartCampusAI.Models
{
    public class SmartCampusRequest
    {
        public SmartCampusModule Module { get; set; } = SmartCampusModule.None;

        public string Operation { get; set; } = "None";
    }
}