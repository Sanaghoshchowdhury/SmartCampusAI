using Microsoft.AspNetCore.Mvc;
using SmartCampusAI.Models;
using SmartCampusAI.Services;

namespace SmartCampusAI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ChatbotController : ControllerBase
    {
        private readonly ChatbotService _chatbotService;

        public ChatbotController(
            ChatbotService chatbotService)
        {
            _chatbotService = chatbotService;
        }

        [HttpPost]
        public async Task<IActionResult> Post(
            [FromBody] ChatRequest request)
        {
            if (request == null)
            {
                return BadRequest();
            }

            var reply = await _chatbotService.GetResponse(
                request.Message,
                request.History,
                request.ChatScope);

            return Ok(new ChatResponse
            {
                Reply = reply
            });
        }
    }
}
