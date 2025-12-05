using WhiteBoard.Models;
using System.Collections.Concurrent;

namespace WhiteBoard.Services;

public interface IDrawingStorageService
{
    void AddStroke(DrawingStroke stroke);
    void RemoveStroke(string strokeId);
    List<DrawingStroke> GetAllStrokes();
    void Clear();
}

public class DrawingStorageService : IDrawingStorageService
{
    private readonly ConcurrentDictionary<string, DrawingStroke> _strokes = new();

    public void AddStroke(DrawingStroke stroke)
    {
        _strokes.TryAdd(stroke.Id, stroke);
    }

    public void RemoveStroke(string strokeId)
    {
        _strokes.TryRemove(strokeId, out _);
    }

    public List<DrawingStroke> GetAllStrokes()
    {
        return _strokes.Values.OrderBy(s => s.CreatedAt).ToList();
    }

    public void Clear()
    {
        _strokes.Clear();
    }
}
