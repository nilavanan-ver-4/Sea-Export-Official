let sketch = function(p) {
  p.setup = function() {
    p.createCanvas(p.windowWidth, p.windowHeight);
    p.background(0);
  };

  p.draw = function() {
    p.ellipse(p.mouseX, p.mouseY, 10, 10);
  };
};

export default sketch;