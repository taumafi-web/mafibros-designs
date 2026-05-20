"use client";
import { useEffect, useRef, useState } from "react";
import * as fabric from "fabric";

export default function Studio() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const fabricRef = useRef<fabric.Canvas | null>(null);

  const [text, setText] = useState("MAFI BROS");
  const [color, setColor] = useState("#000000");
  const [shadowColor, setShadowColor] = useState("#000000");
  const [outlineColor, setOutlineColor] = useState("#000000");
  const [fontSize, setFontSize] = useState(28);
  const [fontFamily, setFontFamily] = useState("Arial");
  const [brushSize, setBrushSize] = useState(2);
  const [eraserSize, setEraserSize] = useState(14);
  const [shadowBlur, setShadowBlur] = useState(12);
  const [zoom, setZoom] = useState(1);
  const [underlineColor, setUnderlineColor] = useState("#000000");
  const [outlineWidth, setOutlineWidth] = useState(3);
  const [cropRadius, setCropRadius] = useState(60);

  const cropPreviewRef = useRef<fabric.Circle | null>(null);
  const history = useRef<any[]>([]);
  const redoStack = useRef<any[]>([]);

  const [opacity, setOpacity] = useState(1);

  useEffect(() => {
    if (!canvasRef.current) return;

    const canvas = new fabric.Canvas(canvasRef.current, {
      width: 900,
      height: 600,
      backgroundColor: "#ffffff",
    });

    fabricRef.current = canvas;
const saveHistory = () => {
  const json = canvas.toJSON();

  // ⭐ Prevent duplicate states
  const last = history.current[history.current.length - 1];
  if (JSON.stringify(last) === JSON.stringify(json)) return;

  history.current.push(json);
  redoStack.current = [];
};
    canvas.on("object:added", saveHistory);
    canvas.on("object:modified", saveHistory);
    canvas.on("object:removed", saveHistory);

    let isPanning = false;

    canvas.on("mouse:wheel", (opt) => {
  const event = opt.e as WheelEvent;
  let zoom = canvas.getZoom();

  zoom *= event.deltaY > 0 ? 0.95 : 1.05;

  if (zoom > 8) zoom = 8;
if (zoom < 0.2) zoom = 0.2;

  canvas.zoomToPoint(
    new fabric.Point(event.offsetX, event.offsetY),
    zoom
  );

  setZoom(zoom);

  event.preventDefault();
  event.stopPropagation();
});

    const garment = new fabric.Rect({
      width: 280,
      height: 360,
      fill: "transparent",
      stroke: "#e5e5e5",
      strokeWidth: 1,
      rx: 20,
      ry: 20,
      left: 310,
      top: 120,
      selectable: false,
    });

const changeOpacity = () => {
  const canvas = fabricRef.current;
  if (!canvas) return;

  const active = canvas.getActiveObject();
  if (!active) return;

  active.set({
    opacity: opacity,   // ⭐ explicit
  });

  canvas.renderAll();
};

    canvas.add(garment);

    const fabricText = new fabric.Textbox("MAFI BROS", {
      left: 350,
      top: 260,
      fill: "#000000",
      fontSize: 28,
      fontWeight: "bold",
    });

    canvas.add(fabricText);
    canvas.setActiveObject(fabricText);

    saveHistory();

    return () => {
      canvas.dispose();
    };
  }, []);

  const getActiveText = (): fabric.Textbox | null => {
    const canvas = fabricRef.current;
    if (!canvas) return null;

    const active = canvas.getActiveObject();
    if (active && active.type === "textbox") {
      return active as fabric.Textbox;
    }
    return null;
  };

  const addText = () => {
    const canvas = fabricRef.current;
    if (!canvas) return;

    const newText = new fabric.Textbox(text, {
      left: 380,
      top: 280,
      fill: color,
      fontSize,
      fontFamily,
      fontWeight: "bold",
    });

    canvas.add(newText);
    canvas.setActiveObject(newText);
    canvas.renderAll();
  };

  const changeColor = () => {
    const canvas = fabricRef.current;
    if (!canvas) return;

    const active = canvas.getActiveObject();
    if (!active) return;

    active.set("fill", color);
    canvas.renderAll();
  };
  const handleZoom = (factor: number) => {
  const canvas = fabricRef.current;
  if (!canvas) return;

  let newZoom = canvas.getZoom() * factor;

  if (newZoom > 5) newZoom = 5;   // was 3
if (newZoom < 0.3) newZoom = 0.3;

  const center = canvas.getVpCenter();

  canvas.zoomToPoint(
    new fabric.Point(center.x, center.y),
    newZoom
  );

  setZoom(newZoom);
  canvas.requestRenderAll();
};
const changeOpacity = () => {
  const canvas = fabricRef.current;
  if (!canvas) return;

  const active = canvas.getActiveObject();
  if (!active) return;

  active.set({
    opacity: opacity,
  });

  canvas.renderAll();
};

const changeFont = () => {
  const canvas = fabricRef.current;
  if (!canvas) return;

  const textObj = getActiveText();
  if (!textObj) return;

  textObj.set("fontFamily", fontFamily);
  textObj.dirty = true;
  canvas.renderAll();
};
  const changeFontSize = () => {
    const canvas = fabricRef.current;
    if (!canvas) return;

    const textObj = getActiveText();
    if (!textObj) return;

    textObj.set("fontSize", fontSize);
    canvas.renderAll();
  };
useEffect(() => {
  updateCursor(brushSize * 2);
}, [brushSize]);

useEffect(() => {
  updateCursor(eraserSize * 2);
}, [eraserSize]);

  const toggleBold = () => {
    const canvas = fabricRef.current;
    if (!canvas) return;

    const textObj = getActiveText();
    if (!textObj) return;

    textObj.set(
      "fontWeight",
      textObj.fontWeight === "bold" ? "normal" : "bold"
    );

    canvas.renderAll();
  };

  const toggleItalic = () => {
    const canvas = fabricRef.current;
    if (!canvas) return;

    const textObj = getActiveText();
    if (!textObj) return;

    textObj.set(
      "fontStyle",
      textObj.fontStyle === "italic" ? "normal" : "italic"
    );

    canvas.renderAll();
  };

  const toggleShadow = () => {
    const canvas = fabricRef.current;
    if (!canvas) return;

    const textObj = getActiveText();
    if (!textObj) return;

    const hasShadow = textObj.shadow;

    textObj.set(
      "shadow",
      hasShadow
        ? null
        : new fabric.Shadow({
            color: shadowColor,
            blur: shadowBlur,
            offsetX: 4,
            offsetY: 4,
          })
    );

    textObj.dirty = true;
    canvas.renderAll();
  };

  const toggleOutline = () => {
    const canvas = fabricRef.current;
    if (!canvas) return;

    const textObj = getActiveText();
    if (!textObj) return;

    const hasOutline = textObj.stroke;

    textObj.set({
      stroke: hasOutline ? null : outlineColor,
      strokeWidth: hasOutline ? 0 : outlineWidth,
    });

    textObj.dirty = true;
    canvas.renderAll();
  };
const enableSelectMode = () => {
  const canvas = fabricRef.current;
  if (!canvas) return;

  canvas.isDrawingMode = false;
  canvas.freeDrawingBrush = undefined;

  canvas.selection = true;
  canvas.discardActiveObject();

  canvas.defaultCursor = "default";
  canvas.requestRenderAll();
};

  const rotateLeft = () => {
    const canvas = fabricRef.current;
    if (!canvas) return;

    const active = canvas.getActiveObject();
    if (!active) return;

    active.rotate((active.angle || 0) - 15);
    canvas.renderAll();
  };

  const rotateRight = () => {
    const canvas = fabricRef.current;
    if (!canvas) return;

    const active = canvas.getActiveObject();
    if (!active) return;

    active.rotate((active.angle || 0) + 15);
    canvas.renderAll();
  };

  const bringForward = () => {
  const canvas = fabricRef.current;
  if (!canvas) return;

  const active = canvas.getActiveObject();
  if (!active) return;

  const objects = canvas.getObjects();
  const index = objects.indexOf(active);

  canvas.moveObjectTo(active, index + 1);
  canvas.renderAll();
};

  const sendBackward = () => {
  const canvas = fabricRef.current;
  if (!canvas) return;

  const active = canvas.getActiveObject();
  if (!active) return;

  const objects = canvas.getObjects();
  const index = objects.indexOf(active);

  canvas.moveObjectTo(active, index - 1);
  canvas.renderAll();
};

  const uploadImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const canvas = fabricRef.current;
    const file = e.target.files?.[0];
    if (!file || !canvas) return;

    const reader = new FileReader();

    reader.onload = async () => {
      if (!reader.result || typeof reader.result !== "string") return;

      const img = await fabric.Image.fromURL(reader.result);

      img.scaleToWidth(140);
      img.set({
        left: canvas.getWidth() / 2 - 70,
        top: canvas.getHeight() / 2 - 70,
      });

      canvas.add(img);
      canvas.setActiveObject(img);
      canvas.renderAll();
    };

    reader.readAsDataURL(file);
  };

  const toggleDraw = () => {
  const canvas = fabricRef.current;
  if (!canvas) return;

  const enable = !canvas.isDrawingMode;

  canvas.isDrawingMode = enable;

  if (enable) {
    const brush = new fabric.PencilBrush(canvas);
    brush.width = brushSize;
    brush.color = color;

    canvas.freeDrawingBrush = brush;
    canvas.selection = false;
    canvas.discardActiveObject();
  } else {
    canvas.freeDrawingBrush = undefined;
    canvas.selection = true;
  }

  canvas.defaultCursor = enable ? "crosshair" : "default";
  canvas.requestRenderAll();
};

  const enableEraser = () => {
  const canvas = fabricRef.current;
  if (!canvas) return;

  canvas.isDrawingMode = true;

  const brush = new fabric.PencilBrush(canvas);
  brush.width = eraserSize;
  brush.color = "#ffffff";

  canvas.freeDrawingBrush = brush;
  canvas.selection = false;
  canvas.discardActiveObject();

  canvas.defaultCursor = "crosshair";
  canvas.requestRenderAll();
};
const updateCursor = (size: number) => {
  const canvas = fabricRef.current;
  if (!canvas) return;

  const circle = `
    radial-gradient(circle, transparent 40%, rgba(0,0,0,0.4) 42%, rgba(0,0,0,0.4) 45%, transparent 47%)
  `;

  canvas.upperCanvasEl.style.cursor = `url("data:image/svg+xml;utf8,
    <svg xmlns='http://www.w3.org/2000/svg' width='${size}' height='${size}'>
      <circle cx='${size/2}' cy='${size/2}' r='${size/2 - 2}'
        fill='none' stroke='black' stroke-width='2'/>
    </svg>
  ") ${size/2} ${size/2}, crosshair`;
};

  const undo = () => {
  const canvas = fabricRef.current;
  if (!canvas || history.current.length < 2) return;

  const current = history.current.pop();
  if (current) redoStack.current.push(current);

  const previous = history.current[history.current.length - 1];
  if (!previous) return;

  canvas.loadFromJSON(previous, () => {
    canvas.requestRenderAll();
  });
};
const toggleUnderline = () => {
  const canvas = fabricRef.current;
  const textObj = getActiveText();
  if (!canvas || !textObj) return;

  const hasUnderline = (textObj as any)._underlineLine;

  if (hasUnderline) {
    canvas.remove((textObj as any)._underlineLine);
    (textObj as any)._underlineLine = null;
  } else {
    const underline = new fabric.Line(
      [0, 0, textObj.width || 100, 0],
      {
        stroke: underlineColor,
        strokeWidth: 2,
        left: textObj.left,
        top: (textObj.top || 0) + (textObj.height || 20) / 2 + 10,
        selectable: false,
        evented: false,
      }
    );

    (textObj as any)._underlineLine = underline;
    canvas.add(underline);
  }

  canvas.requestRenderAll();
};

  const redo = () => {
  const canvas = fabricRef.current;
  if (!canvas || redoStack.current.length === 0) return;

  const state = redoStack.current.pop();
  if (!state) return;

  history.current.push(state);

  canvas.loadFromJSON(state, () => {
    canvas.requestRenderAll();
  });
};
const addRectangle = () => {
  const canvas = fabricRef.current;
  if (!canvas) return;

  const rect = new fabric.Rect({
    width: 140,
    height: 90,
    fill: color,
    left: 380,
    top: 260,
    rx: 10,
    ry: 10,
  });

  canvas.add(rect);
  canvas.setActiveObject(rect);
  canvas.renderAll();
};
const addCircle = () => {
  const canvas = fabricRef.current;
  if (!canvas) return;

  const circle = new fabric.Circle({
    radius: 50,
    fill: color,
    left: 420,
    top: 280,
  });

  canvas.add(circle);
  canvas.setActiveObject(circle);
  canvas.renderAll();
};
const addTriangle = () => {
  const canvas = fabricRef.current;
  if (!canvas) return;

  const triangle = new fabric.Triangle({
    width: 100,
    height: 100,
    fill: color,
    left: 420,
    top: 260,
  });

  canvas.add(triangle);
  canvas.setActiveObject(triangle);
  canvas.renderAll();
};
const deleteSelected = () => {
  const canvas = fabricRef.current;
  const active = canvas?.getActiveObject();

  if (!canvas || !active) return;

  canvas.remove(active);
  canvas.renderAll();
};
const cropToCircle = () => {
  const canvas = fabricRef.current;
  const active = canvas?.getActiveObject();

  if (!canvas || !active || active.type !== "image") return;

  // Remove old preview if exists
  if (cropPreviewRef.current) {
    canvas.remove(cropPreviewRef.current);
  }

  const preview = new fabric.Circle({
    radius: cropRadius,
    fill: "rgba(0,0,0,0.2)",
    originX: "center",
    originY: "center",
    left: active.left,
    top: active.top,
    selectable: false,
    evented: false,
  });

  cropPreviewRef.current = preview;
  canvas.add(preview);
  canvas.renderAll();
};
const applyCrop = () => {
  const canvas = fabricRef.current;
  const active = canvas?.getActiveObject();

  if (!canvas || !active || active.type !== "image") return;

  active.set({
    clipPath: new fabric.Circle({
      radius: cropRadius,
      originX: "center",
      originY: "center",
    }),
  });

  if (cropPreviewRef.current) {
    canvas.remove(cropPreviewRef.current);
    cropPreviewRef.current = null;
  }

  canvas.renderAll();
};

  return (
    <main className="min-h-screen bg-zinc-50 flex">
      <aside className="w-80 bg-white border-r p-6 space-y-5 overflow-y-auto h-screen">
        <h1 className="text-2xl font-bold">MAFI BROS. DESIGNS STUDIO</h1>

        <input
          className="w-full border rounded-lg p-2"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <div>
          <p className="text-sm">Text Colour</p>
          <input type="color" className="w-full h-10" value={color}
            onChange={(e) => setColor(e.target.value)} />
        </div>
<div>
  <p className="text-sm">Crop Radius</p>
  <input
    type="range"
    min="20"
    max="150"
    value={cropRadius}
    onChange={(e) => setCropRadius(parseInt(e.target.value))}
  />
</div>
        <div>
          <p className="text-sm">Shadow Colour</p>
          <input type="color" className="w-full h-10" value={shadowColor}
            onChange={(e) => setShadowColor(e.target.value)} />
        </div>

        <div>
          <p className="text-sm">Outline Colour</p>
          <input type="color" className="w-full h-10" value={outlineColor}
            onChange={(e) => setOutlineColor(e.target.value)} />
        </div>
<div>
  <p className="text-sm font-semibold">Shapes</p>
  <div className="grid grid-cols-3 gap-2">
    <button onClick={addRectangle} className="border rounded p-2">▭</button>
    <button onClick={addCircle} className="border rounded p-2">◯</button>
    <button onClick={addTriangle} className="border rounded p-2">△</button>
  </div>
</div>
<div>
  <p className="text-sm font-semibold">Zoom</p>
  <div className="grid grid-cols-2 gap-2">
    <button onClick={() => handleZoom(1.1)}>Zoom In</button>

    <button onClick={() => handleZoom(0.9)}>Zoom Out</button>
  </div>
</div>

        <div>
          <p className="text-sm">Text Size</p>
          <input type="range" min="12" max="80" value={fontSize}
            onChange={(e) => setFontSize(parseInt(e.target.value))}
            onMouseUp={changeFontSize}
            className="w-full"
          />
        </div>
<div>
  <p className="text-sm">Underline Colour</p>
  <input
    type="color"
    value={underlineColor}
    onChange={(e) => setUnderlineColor(e.target.value)}
  />
</div>
        <div>
          <p className="text-sm">Font</p>
          <select
            className="w-full border rounded-lg p-2"
            value={fontFamily}
            onChange={(e) => setFontFamily(e.target.value)}
          >
            <option value="Arial">Arial</option>
            <option value="Impact">Impact</option>
            <option value="Times New Roman">Times New Roman</option>
            <option value="Courier New">Courier New</option>
          </select>
        </div>

        <div>
          <p className="text-sm">Shadow Blur</p>
          <input type="range" min="0" max="30" value={shadowBlur}
            onChange={(e) => setShadowBlur(parseInt(e.target.value))}
          />
        </div>

        <div>
          <p className="text-sm">Outline Thickness</p>
          <input type="range" min="0" max="10" value={outlineWidth}
            onChange={(e) => setOutlineWidth(parseInt(e.target.value))}
          />
        </div>

        <button onClick={addText} className="w-full bg-black text-white py-2 rounded-lg">
          Add Text
        </button>

        <button onClick={changeColor} className="w-full border py-2 rounded-lg">
          Apply Colour
        </button>

        <button onClick={changeFont} className="w-full border py-2 rounded-lg">
          Apply Font
        </button>
        <button
  onClick={cropToCircle}
  className="w-full border py-2 rounded-lg"
>
  Crop to Circle ✂️
</button>
<button
  onClick={deleteSelected}
  className="w-full border py-2 rounded-lg text-red-500"
>
  Delete Selected 🗑
</button>

        <div className="grid grid-cols-3 gap-2">
          <button onClick={toggleBold} className="border rounded p-2">Bold</button>
          <button onClick={toggleItalic} className="border rounded p-2">Italic</button>
          <button onClick={toggleUnderline} className="border rounded p-2">Underline</button>
          <button onClick={toggleShadow} className="border rounded p-2">Shadow</button>
          <button onClick={toggleOutline} className="border rounded p-2">Outline</button>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <button onClick={rotateLeft} className="border rounded p-2">↺ Rotate</button>
          <button onClick={rotateRight} className="border rounded p-2">Rotate ↻</button>
        </div>

        <div>
  <p className="text-sm">Opacity</p>
  <input
    type="range"
    min="0"
    max="1"
    step="0.05"
    value={opacity}
    onChange={(e) => setOpacity(parseFloat(e.target.value))}
  />
  <button
    onClick={changeOpacity}
    className="w-full border py-1 rounded-lg mt-1"
  >
    Apply Opacity
  </button>
</div>

        <div className="grid grid-cols-2 gap-2">
          <button onClick={bringForward} className="border rounded p-2">
            Bring Forward ⬆
          </button>
          <button onClick={sendBackward} className="border rounded p-2">
            Send Back ⬇
          </button>
        </div>

        <label className="w-full border py-2 rounded-lg text-center cursor-pointer block">
          Upload Image
          <input type="file" accept="image/*" onChange={uploadImage} className="hidden" />
        </label>

        <button onClick={toggleDraw} className="w-full border py-2 rounded-lg">
          Draw ✏️
        </button>

        <button onClick={enableEraser} className="w-full border py-2 rounded-lg">
          Eraser 🧽
        </button>

        <button
  onClick={enableSelectMode}
  className="w-full border py-2 rounded-lg"
>
  Select / Move 🖱
</button>

        <div className="grid grid-cols-2 gap-2">
          <button onClick={undo} className="border rounded p-2">Undo ↶</button>
          <button onClick={redo} className="border rounded p-2">Redo ↷</button>
        </div>
      </aside>

      <section className="flex-1 flex items-center justify-center">
        <canvas ref={canvasRef} className="border rounded-2xl shadow-lg" />
      </section>
    </main>
  );
}