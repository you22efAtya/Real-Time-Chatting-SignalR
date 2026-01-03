using Microsoft.AspNetCore.SignalR;
using SignalRDemo.Contexts;
using SignalRDemo.Models;

namespace SignalRDemo.Hubs;

public class ChatHub : Hub
{
    private readonly ILogger<ChatHub> _logger;
    private readonly ChatDbContext _dbContext;

    public ChatHub(ILogger<ChatHub> logger , ChatDbContext dbContext)
    {
        _logger = logger;
        _dbContext = dbContext;
    }


    // Send Individual Message 
    public async Task SendMessage(string user, string message)
    {
        await Clients.Others.SendAsync("RecieveMessage",user,message);

        var msg = new Message()
        {
            UserName = user,
            MessageText = message
        };

        await _dbContext.Messages.AddAsync(msg);

        await _dbContext.SaveChangesAsync();
    }


    // Join Group 
    
    public async Task JoinGroup(string groupName , string userName)
    {
        await Groups.AddToGroupAsync(Context.ConnectionId, groupName);

        await Clients.OthersInGroup(groupName).SendAsync("NewMemberJoin", userName, groupName);

        _logger.LogInformation(Context.ConnectionId);
    }

    // Send Message To Group

    public async Task SendMessageToGroup(string groupName,string sender, string message)
    {
        await Clients.Group(groupName).SendAsync("RecieveMessageFromGroup", sender, message);

        var msg = new Message()
        {
            UserName = sender,
            MessageText = message
        };

        await _dbContext.Messages.AddAsync(msg);

        await _dbContext.SaveChangesAsync();
    }
}
