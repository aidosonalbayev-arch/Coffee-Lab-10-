# Prompts used (in order)

Agent: Claude Code in VS Code with the remote Figma MCP server (`https://mcp.figma.com/mcp`, see `.mcp.json` / `.vscode/mcp.json`).
Figma file: https://www.figma.com/design/GmEFHFbd1Hlhj6ah4oYx5Z

---

## 0. Connection check

```
#get_design_context
```
→ The Figma MCP tools showed up (`get_design_context`, `get_screenshot`, `get_metadata`, `get_variable_defs`, `use_figma`, …).
`whoami` → authenticated, Student plan.

## 1. Design v1 ("before", deliberately rough)

```
Create a new Figma design file "Lab 10 — Design-to-Code (Coffee App)".
On the first page draw 3 mobile screens (375×812) of a coffee ordering app: Home, Product detail, Cart.
Draw it quickly, the way a beginner would: plain frames and rectangles with absolute positions,
hex colors typed in by hand, default layer names, no components, no variables, no auto layout.
```

## 2. Code generation v1

```
Generate HTML/CSS from these frames:
https://www.figma.com/design/GmEFHFbd1Hlhj6ah4oYx5Z?node-id=1-2
https://www.figma.com/design/GmEFHFbd1Hlhj6ah4oYx5Z?node-id=1-26
https://www.figma.com/design/GmEFHFbd1Hlhj6ah4oYx5Z?node-id=1-45
Plain HTML + CSS, no frameworks. Put it in /before. Keep the output close to what get_design_context returns.
```

## 3. Design improvement (v2)

```
Rebuild the same app on a new page "v2 — After (design system)" as a proper design system:
1) Variables: a Primitives collection (brown/*, neutral/*), a semantic Color collection
   (color/bg/*, color/text/*, color/border/*, color/icon/*) aliased to the primitives,
   and a Spacing & Radius collection (space/4…32, radius/sm…full). Set scopes and the WEB code syntax var(--…).
2) Text styles: Heading/H1, Heading/H2, Title/Card, Body/Regular, Body/Small, Label/Button, Label/Chip, Price/Large, Price/Small.
3) Components with variants on the "Design System" page: Button (Variant × State), Chip (State),
   Size Option (State), Icon Button (Variant + Icon instance swap), Nav Item (State + Icon swap),
   Quantity Stepper, Search Field, Top Bar, Bottom Nav, Product Card (Tone), Cart Item (Tone), Icon/* set.
4) Screens Home / Product Detail / Cart built from instances only, everything in Auto Layout,
   every layer named by its meaning (header, product-grid, purchase-bar…). Add the missing content:
   4 products, category chips, a See all link, bottom navigation, cart summary (subtotal/delivery/total).
```

## 4. Code generation v2

```
Generate code from the improved frames:
https://www.figma.com/design/GmEFHFbd1Hlhj6ah4oYx5Z?node-id=3-2
https://www.figma.com/design/GmEFHFbd1Hlhj6ah4oYx5Z?node-id=3-110
https://www.figma.com/design/GmEFHFbd1Hlhj6ah4oYx5Z?node-id=3-144
HTML/CSS/JS in /after. Move the Figma variables into tokens.css under the same names, map each Figma component
to a CSS class, use flexbox instead of absolute positioning, download the icons as SVG into assets/icons.
Make it interactive: chips filter, the size option changes the price, the + button adds to the cart, the stepper
recalculates the total, an empty cart disables the button (Button State=Disabled). On a phone show one screen at a time.
```

## 4b. Rewrite in React and add coffee photos

```
Everything should be in English. The app looks weak: rebuild after/ with React (Vite),
one React component per Figma component set, and add real coffee photos.
Put the same photos into the Figma v2 screens (Product Card image, product hero, Cart Item thumbnail)
so the design and the code still match.
```
→ Photos downloaded to `after/public/images/` and uploaded to Figma with `upload_assets`.
Instance-child layers cannot be upload targets, so their `imageHash` values were copied onto the slots with `use_figma`.

## 5. Comparison

```
Take screenshots of the Figma frames and of the generated pages (desktop 1365px and mobile 390px)
into report/screenshots. Build a table of differences: spacing, colors, fonts, responsiveness, structure.
Count in Figma: layers with default names, auto layout frames, instances, hard-coded fills vs fills bound to variables.
```

## 6. Fixing what confused the agent

```
In the v2 code get_design_context gave the back and minus buttons data-name="icon/plus",
and the heart/bag/user icons data-name="icon/home". Instance swap keeps the original layer name.
Rename the icon slot inside Icon Button and Nav Item to a neutral "icon".
```

## 7. Bonus — code → Figma

```
Send the coded Home page back to Figma as editable layers on a new page "Bonus — Code → Figma"
and evaluate how clean the structure is.
```
(This session had no `generate_figma_design` / `html_to_figma` tool, so the agent read the rendered page's DOM
in headless Chrome (bounding boxes, computed colors and fonts) and rebuilt it with `use_figma` as frames, text and vectors.)
