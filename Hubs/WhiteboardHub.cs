using Microsoft.AspNetCore.SignalR;
using WhiteBoard.Models;
using WhiteBoard.Services;

namespace WhiteBoard.Hubs;

public class WhiteboardHub : Hub
{
    private readonly IDrawingStorageService _storageService;

    public WhiteboardHub(IDrawingStorageService storageService)
    {
        _storageService = storageService;
    }

    public async Task SendStroke(DrawingStroke stroke)
    {
        _storageService.AddStroke(stroke);
        await Clients.Others.SendAsync("ReceiveStroke", stroke);
    }

    public async Task DeleteStroke(string strokeId)
    {
        _storageService.RemoveStroke(strokeId);
        await Clients.Others.SendAsync("RemoveStroke", strokeId);
    }

    public async Task ClearCanvas()
    {
        _storageService.Clear();
        await Clients.All.SendAsync("ClearCanvas");
    }

    public async Task GetAllStrokes()
    {
        var strokes = _storageService.GetAllStrokes();
        await Clients.Caller.SendAsync("LoadStrokes", strokes);
    }

    public override async Task OnConnectedAsync()
    {
        await base.OnConnectedAsync();
        var strokes = _storageService.GetAllStrokes();
        await Clients.Caller.SendAsync("LoadStrokes", strokes);
    }
}
