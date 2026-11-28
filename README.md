# Lab 10 — Design-to-Code with Figma MCP

This is a mobile coffee ordering app, built twice:
- `before/`: a rough design and the plain HTML/CSS generated from it.
- `after/`: the same app with a proper design system in Figma and a React app generated from it, using real coffee photos.

- **Figma:** https://www.figma.com/design/GmEFHFbd1Hlhj6ah4oYx5Z
- **Report (screenshots, table of differences, conclusions):** [report/REPORT.md](report/REPORT.md)
- **Prompts:** [prompts.md](prompts.md)

## Structure

```
.mcp.json / .vscode/mcp.json   remote Figma MCP server (https://mcp.figma.com/mcp)
before/                        v1: plain HTML/CSS from the raw frames (absolute positions, hex values)
after/                         v2: React + Vite
  src/styles/tokens.css        Figma variables as CSS custom properties (same names)
  src/styles/components.css    one block per Figma component / variant
  src/components/index.jsx     one React component per Figma component set
  src/screens/                 Home, ProductDetail, Cart (Figma frames 3:2, 3:110, 3:144)
  src/data.js                  menu, sizes, prices
  public/icons/                SVGs downloaded from Figma via MCP
  public/images/               coffee photos (the same images as in the Figma design)
report/
  REPORT.md
  screenshots/                 Figma vs code, desktop and mobile, bonus
prompts.md
```

## Running it

**v1:** open `before/index.html` in a browser.

**v2:**
```bash
cd after
npm install
npm run dev        # http://localhost:5173
# or: npm run build && npm run preview
```
On desktop the three screens are shown side by side as phones. In a window narrower than 860px, one screen fills the window; you move between screens with the bottom navigation, the product cards, "Buy Now" and the Back buttons.

Photos: Unsplash (free license).
