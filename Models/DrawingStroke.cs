namespace WhiteBoard.Models;

public class DrawingStroke
{
    public string Id { get; set; } = Guid.NewGuid().ToString();
    public List<Point> Points { get; set; } = new();
    public string Color { get; set; } = "#000000";
    public int Width { get; set; } = 2;
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}

public class Point
{
    public double X { get; set; }
    public double Y { get; set; }
}
