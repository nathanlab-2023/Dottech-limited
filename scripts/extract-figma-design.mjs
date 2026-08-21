import fs from "node:fs";
import path from "node:path";

const inputPath = process.argv[2] ?? "figma-file.json";
const outputPath = process.argv[3] ?? path.join("docs", "figma-extraction-summary.json");

function toHexColor(color) {
  if (!color || typeof color !== "object") return null;

  const { r, g, b, a = 1 } = color;
  if (typeof r !== "number" || typeof g !== "number" || typeof b !== "number") {
    return null;
  }

  const toChannel = (value) => Math.round(value * 255)
    .toString(16)
    .padStart(2, "0");

  const hex = `#${toChannel(r)}${toChannel(g)}${toChannel(b)}`.toUpperCase();

  if (a < 1) {
    return `${hex}${Math.round(a * 255).toString(16).padStart(2, "0")}`.toUpperCase();
  }

  return hex;
}

function flatten(node, nodes = []) {
  if (!node || typeof node !== "object") return nodes;

  nodes.push(node);

  if (Array.isArray(node.children)) {
    for (const child of node.children) {
      flatten(child, nodes);
    }
  }

  return nodes;
}

function ensureArray(value) {
  return Array.isArray(value) ? value : [];
}

function main() {
  const absoluteInputPath = path.resolve(process.cwd(), inputPath);

  if (!fs.existsSync(absoluteInputPath)) {
    throw new Error(`Figma export not found at ${absoluteInputPath}. Run the export step first.`);
  }

  const figmaFile = JSON.parse(fs.readFileSync(absoluteInputPath, "utf8"));
  const allNodes = flatten(figmaFile.document || figmaFile);

  const canvases = allNodes
    .filter((node) => node.type === "CANVAS")
    .map((node) => ({
      id: node.id,
      name: node.name,
      background: toHexColor(node.backgroundColor),
      childrenCount: node.children?.length ?? 0,
    }));

  const textNodes = allNodes
    .filter((node) => node.type === "TEXT")
    .map((node) => ({
      id: node.id,
      name: node.name,
      characters: node.characters ?? "",
      fontFamily: node.style?.fontFamily ?? null,
      fontSize: node.style?.fontSize ?? null,
      fontWeight: node.style?.fontWeight ?? null,
      textAlign: node.style?.textAlignHorizontal ?? null,
      color: toHexColor(node.fills?.[0]?.color ?? null),
      fillAlpha: node.fills?.[0]?.color?.a ?? null,
      x: node.absoluteBoundingBox?.x ?? null,
      y: node.absoluteBoundingBox?.y ?? null,
      width: node.absoluteBoundingBox?.width ?? null,
      height: node.absoluteBoundingBox?.height ?? null,
    }));

  const colors = new Map();
  for (const node of allNodes) {
    const fillList = ensureArray(node.fills);
    const borderList = ensureArray(node.strokes);
    const candidates = [...fillList, ...borderList];

    for (const entry of candidates) {
      const hex = toHexColor(entry?.color);
      if (!hex) continue;
      colors.set(hex, (colors.get(hex) ?? 0) + 1);
    }
  }

  const palette = [...colors.entries()]
    .sort((a, b) => b[1] - a[1])
    .map(([hex, count]) => ({ hex, count }));

  const typography = [...new Map(
    textNodes
      .filter((node) => node.fontFamily && node.fontSize)
      .map((node) => [
        `${node.fontFamily}-${node.fontSize}-${node.fontWeight ?? "normal"}`,
        {
          fontFamily: node.fontFamily,
          fontWeight: node.fontWeight,
          fontSize: node.fontSize,
          examples: 1,
        },
      ])
  ).entries()].map(([, value]) => value);

  const summary = {
    sourceFile: inputPath,
    generatedAt: new Date().toISOString(),
    canvasCount: canvases.length,
    canvasNames: canvases.map((canvas) => canvas.name),
    textNodeCount: textNodes.length,
    colors: palette.slice(0, 12),
    typeStyles: typography.slice(0, 12),
    sampleTextNodes: textNodes.slice(0, 12),
  };

  fs.mkdirSync(path.dirname(path.resolve(process.cwd(), outputPath)), { recursive: true });
  fs.writeFileSync(path.resolve(process.cwd(), outputPath), `${JSON.stringify(summary, null, 2)}\n`, "utf8");

  console.log(`Extracted ${summary.canvasCount} canvases and ${summary.textNodeCount} text nodes from ${inputPath}`);
  console.log(`Design summary written to ${outputPath}`);
  console.log(JSON.stringify({
    canvasNames: summary.canvasNames,
    topColors: summary.colors.map((color) => color.hex),
  }, null, 2));
}

try {
  main();
} catch (error) {
  console.error(error instanceof Error ? error.message : String(error));
  process.exit(1);
}
