# Lab 10 — Design-to-Code: Figma MCP + VS Code

**Topic:** a mobile coffee ordering app (3 screens: Home, Product Detail, Cart)
**Figma file:** (https://www.figma.com/design/GmEFHFbd1Hlhj6ah4oYx5Z/Lab-10)
**Code:** this repository (`before/` = generation 1, plain HTML/CSS; `after/` = generation 2, React + Vite)
**Prompts:** [../prompts.md](../prompts.md)

| Figma page                            | Contents                                                                                                                  |
| ------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| `v1 — Before (raw)`                   | Rough design: absolute positions, hex colours typed in by hand, default layer names such as "Rectangle 12"                |
| `Design System (tokens + components)` | 3 variable collections (44 variables), 9 text styles, 7 component sets, 5 single components and 8 icons                   |
| `v2 — After (design system)`          | The same screens built only from instances, Auto Layout and tokens, with the missing content added and real coffee photos |
| `Bonus — Code → Figma (DOM import)`   | The Home screen sent from the code back into Figma                                                                        |

---

## 1. MCP setup

1. I added the remote server `https://mcp.figma.com/mcp` to `.vscode/mcp.json` (for VS Code + Copilot) and to `.mcp.json` (for Claude Code in VS Code).
2. I signed in with my Figma account through OAuth (`whoami` → Student plan, Full seat).
3. Check: typing `#get_design_context` in the chat listed the tools: `get_design_context`, `get_screenshot`, `get_metadata`, `get_variable_defs`, `use_figma`, `upload_assets`, `create_new_file` and more.
4. I used both directions:
   - **Figma → code** with `get_design_context`.
   - **Agent → Figma** with `use_figma` and `upload_assets`. The agent created the file, tokens, components and screens, and later uploaded the coffee photos.

### MCP setup in VS Code with GitHub Copilot

1. Add the Figma MCP server to the workspace `.mcp.json`:
   ```json
   {
     "mcpServers": {
       "figma": { "type": "http", "url": "https://mcp.figma.com/mcp" }
     }
   }
   ```
2. In VS Code, start the Figma MCP server.
   ![Figma MCP running in VS Code](screenshots/mcp-copilot-1.png)
3. Complete the Figma authentication flow when prompted.
4. Open GitHub Copilot Chat in **Agent** mode.
5. Type `#get_design_context` and check that the Figma MCP tools appear in the tool list.
6. Call **Get Design Context** on a frame node, such as `3:2`, and confirm the design context is returned.
   ![Get Design Context call in Copilot](screenshots/mcp-copilot-2.png)

---

## 2. Design: before vs after

### v1: rough version

![Figma v1](screenshots/figma-v1-before.png)

### v2: rebuilt with a design system

![Figma v2](screenshots/figma-v2-after.png)

### Metrics for the target screens

| Metric                    | v1   | v2    |
| ------------------------- | ---- | ----- |
| Auto Layout frames        | 0/3  | 38/49 |
| Colors bound to variables | 0/60 | 95/95 |
| Text styles used          | 0/38 | 58/58 |
| Component instances       | 0    | 65    |
| Components with variants  | 0    | 8     |
| Default layer names       | 19   | 0     |

The photos were uploaded with `upload_assets` and set as image fills on the `image` / `thumbnail` / `product-image` slots of the Product Card and Cart Item instances. The components themselves keep the token-coloured placeholder.

### Design system (components and variants)

![Design system](screenshots/figma-design-system.png)

### Figma file metrics (counted with `use_figma`)

| Metric                                                          | v1 (before)                                                      | v2 (after)                                               |
| --------------------------------------------------------------- | ---------------------------------------------------------------- | -------------------------------------------------------- |
| Total layers                                                    | 60                                                               | 196                                                      |
| Layers with default names (`Rectangle 7`, `iPhone 13 mini - 2`) | **22**, plus 38 text layers named automatically after their text | **0**                                                    |
| Auto Layout frames                                              | **0**                                                            | **82**                                                   |
| Component instances                                             | 0                                                                | 65                                                       |
| Fills bound to variables                                        | 0                                                                | **103**                                                  |
| Hard-coded fills                                                | **60** (15 different hex values)                                 | **0**                                                    |
| Text layers using a text style                                  | 0 / 38                                                           | **58 / 58**                                              |
| Imagery                                                         | none                                                             | 4 coffee photos as image fills                           |
| Content                                                         | 2 products, 2 chips, no navigation                               | 4 products, 4 chips, "See all", bottom nav, cart summary |

---

## 3. Before / after: generated code

|        | Figma                                | Code (desktop)                   |
| ------ | ------------------------------------ | -------------------------------- |
| **v1** | ![](screenshots/figma-v1-before.png) | ![](screenshots/code-before.png) |
| **v2** | ![](screenshots/figma-v2-after.png)  | ![](screenshots/code-after.png)  |

**Mobile (390 px):**

| v1 code                                 | v2 code                                |
| --------------------------------------- | -------------------------------------- |
| ![](screenshots/code-before-mobile.png) | ![](screenshots/code-after-mobile.png) |

### What the agent received (excerpts from `get_design_context`)

**v1:** everything is absolute, unnamed and typed in as raw colours:

```jsx
<div className="absolute bg-[#6f4e37] h-[56px] left-[155px] rounded-[14px] top-[700px] w-[200px]" data-node-id="1:43" />
<p className="absolute font-['Inter:Bold'] left-[215px] text-[16px] text-white top-[717px]" data-node-id="1:44">Buy Now</p>
```

The agent cannot tell that this is a button. It sees only a rectangle with a separate piece of text on top of it.

**v2:** a component with props and tokens:

```jsx
function Button({ label = "Button", state = "Default", variant = "Primary" }) {
  <div className="bg-[var(--color-bg-brand,#6f4e37)] flex gap-[var(--space-8,8px)] px-[var(--space-24,24px)] py-[var(--space-16,16px)] rounded-[var(--radius-lg,16px)]">
```

The response also lists the text styles (`Heading/H1: Poppins Bold 24/32` …) and each component's `description`.

### How the v2 output was turned into the React app

`get_design_context` returns React + Tailwind as a reference. In `after/` it was adapted as follows:

| Figma                                                                    | React (`after/src`)                                                                                                                                                                        |
| ------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Variables (Primitives / Color / Spacing & Radius)                        | `styles/tokens.css`, using the same names as the WEB code syntax of each variable                                                                                                          |
| Component sets                                                           | 12 components in `components/index.jsx`: `Button`, `Chip`, `SizeOption`, `IconButton`, `SearchField`, `TopBar`, `ProductCard`, `CartItem`, `QuantityStepper`, `BottomNav`, `Icon`, `Photo` |
| Variant properties (`State=Selected`, `Variant=Ghost`, `State=Disabled`) | Props and real state (`selected`, `variant`, `disabled`), rendered as `aria-pressed`, `aria-checked`, `aria-current`, `:disabled`                                                          |
| Frames 3:2 / 3:110 / 3:144                                               | `screens/Home.jsx`, `screens/ProductDetail.jsx`, `screens/Cart.jsx`                                                                                                                        |
| Icon instances                                                           | SVGs downloaded from the MCP assets into `public/icons/`                                                                                                                                   |
| Image fills                                                              | `public/images/*.jpg`: the same photos as in Figma, plus 3 extra drinks shown after "See all"                                                                                              |

---

## 4. Tables of differences

### 4.1 Design ↔ code (each generation compared with its own Figma design)

| Aspect                                                    | v1: Figma → code                                                                                                                                                                                            | v2: Figma → React                                                                                                                                                                                                                                           |
| --------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Spacing / position**                                    | Pixel-identical, but only inside a fixed 375×812 frame. 57 `left`/`top` coordinates were copied by hand. "Buy Now" and "Order" are not centred in their buttons; they sit at Figma's `left: 215px`          | Auto Layout → flexbox/grid, padding/gap → `var(--space-*)`. No visible difference (±1 px from font rendering)                                                                                                                                               |
| **Colours**                                               | 17 different hex values. `#6f4e37`/`#6e4d36`, `#888`/`#999` and `#222`/`#333` should each have been one colour, and the agent cannot merge them                                                             | Every colour comes from `tokens.css`, with the same names as the Figma variables (`--color-text-brand`). `components.css` has only 3 hex values: page background, phone bezel and star                                                                      |
| **Fonts**                                                 | `line-height: normal`, because Figma had no line height set, so heights differ slightly in the browser. One role used different weights: a heading in Inter Bold 16 on one screen and in Poppins on another | Each text style became a CSS shorthand (`--text-h1: 700 24px/32px Poppins`), with fixed line heights                                                                                                                                                        |
| **Images**                                                | Flat brown rectangles                                                                                                                                                                                       | The same photos as in Figma, with `object-fit: cover` and a token-coloured placeholder while loading                                                                                                                                                        |
| **Icons**                                                 | "<", "+" and "− 1 +" were plain text. The stepper was one text line and could not be clicked                                                                                                                | SVG icons inside `<button>` elements, each with an `aria-label`                                                                                                                                                                                             |
| **Responsiveness**                                        | None: at 390 px the frame is cut off (see the screenshot)                                                                                                                                                   | Under 860 px one screen fills the viewport, and screens change through the bottom nav, product cards and Back buttons                                                                                                                                       |
| **Semantics / a11y**                                      | No semantic tags. Classes such as `.n1-43` were derived from node IDs                                                                                                                                       | `header`, `nav`, `ul/li`, `button`, `role="radiogroup"`, `aria-pressed`, `aria-current`, `aria-live`                                                                                                                                                        |
| **Interactivity**                                         | None (a static picture)                                                                                                                                                                                     | Chip filter and search; "See all" / "Show less"; size changes the price; "+" adds to the cart with a toast and a badge on Cart; the stepper recalculates the total; "Place Order"; the button is `disabled` when the cart is empty (Figma `State=Disabled`) |
| **Reuse**                                                 | The card and the cart item were each copied twice                                                                                                                                                           | One React component per Figma component                                                                                                                                                                                                                     |
| **Extra form controls not in the design (hallucination)** | `before/index.html` contains a district selector, comment textarea, and empty contact fieldset that are absent from Figma. Cause: unnamed layers, no components, little semantic context.                   | None; these controls are not present in the generated app.                                                                                                                                                                                                  |

Intentional differences from the v2 Figma design: the code adds a "Size M" line in each cart item (because the order now stores the chosen size), an initial in the avatar, a count badge on the Cart icon, phone bezels on desktop, and 3 extra drinks behind "See all".

### 4.2 Generation 1 vs generation 2

| Metric                             | v1 code (HTML/CSS)                   | v2 code (React)                                             |
| ---------------------------------- | ------------------------------------ | ----------------------------------------------------------- |
| Hard-coded hex                     | 68 occurrences (17 different values) | 3 (page background, bezel, star; `tokens.css` not counted)  |
| `var(--token)` uses                | 0                                    | 129                                                         |
| `position: absolute`               | every element (57)                   | 2 (the overlay toast and the badge)                         |
| Class / component names            | `.n1-17`, `.r`, `.t`                 | `<ProductCard>`, `.icon-btn--brand`, `<BottomNav>`          |
| Changing a colour or spacing value | search 68 places                     | edit one token                                              |
| At 390 px                          | cut off                              | correct                                                     |
| State                              | none                                 | React `useState`: cart, size, filter, search, active screen |

### 4.3 Issue found during iteration

In the first v2 generation, `get_design_context` gave the back button and the "−" button `data-name="icon/plus"`, and the heart, bag and user icons `data-name="icon/home"`.

- **Cause:** an **instance swap** replaces the icon, but the slot layer keeps the name of the original icon. An agent that trusts layer names could have picked the wrong icon. I checked the SVG contents to confirm which icon each one was.
- **Fix:** I renamed the slot in the Icon Button and Nav Item components to a neutral `icon`.

A second, smaller issue came up when adding photos: `upload_assets` does not accept IDs of layers inside an instance (`I3:31;2:85`) as targets. I uploaded the photos as loose frames, copied their `imageHash` onto the slots with `use_figma`, and then deleted the loose frames.

---

## 5. Bonus: code → Figma

![Code to Figma](screenshots/figma-bonus-code-to-figma.png)

This session had no `generate_figma_design` / `html_to_figma` tool, so I used a workaround:

1. The agent opened the v2 Home page in headless Chrome.
2. It read the DOM's computed styles and coordinates into JSON.
3. It turned that JSON into Figma layers with `use_figma`.

The capture was made from the plain-HTML version of `after/`, before the React rewrite, so it has no photos. The DOM structure is the same as in the React version.

**Result:** 59 frames, 25 text layers and 9 vectors. It looks the same as the code.

**How clean is the structure?**

| ✅ Good                                                                                                                                          | ❌ Bad                                                                          |
| ------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------- |
| Layer names came from CSS classes (`li.card`, `nav.bottom-nav`) because the v2 code is semantic. From v1 code they would have been `div.r.n1-12` | No Auto Layout: everything uses absolute coordinates, so the v1 problem is back |
| Text stays editable text, and icons are vectors                                                                                                  | No components: the 4 cards are 4 separate frames, not instances                 |
| The hierarchy follows the DOM (header → greeting → h1)                                                                                           | No variables: colours are hex again and the tokens are lost                     |
|                                                                                                                                                  | Extra nesting: an empty frame wraps every text `span`                           |
|                                                                                                                                                  | The chip row is not clipped, because CSS `overflow` did not carry over to Figma |

**Conclusion:** the code → design direction is pixel-accurate but raw as a design system. Use it only as a visual reference, then rebuild the screen from the components on the Design System page.

---

## 6. Conclusions: what helps the AI and what gets in its way

**Helps**

1. **Auto Layout:** the agent writes flex, gap and padding instead of absolute coordinates. This matters most for responsiveness.
2. **Variables with code syntax:** `get_design_context` returns `var(--color-bg-brand, #6f4e37)` directly. Token names carry straight into the code, so the same colour never ends up as two slightly different hex values.
3. **Components and variants:** the agent produces `Button({ variant, state })` and `Chip({ state })`, which map directly to React components with props. Variants (Selected, Disabled, Active) become real UI state.
4. **Text styles:** font, size and line height live in one place and arrive as a separate list in the response.
5. **Meaningful layer names** (`purchase-bar`, `product-grid`, `cart-item/americano`) become class names, component names and semantic tags.
6. **Component descriptions:** the agent knows the usage rules, for example "Disabled = 40% opacity".
7. **Real images as image fills:** the agent downloads them as assets and places them in the same slots, so the code matches the design visually.

**Gets in the way**

1. Unnamed layers (`Rectangle 12`) produce class names built from node IDs (`.n1-12`).
2. Near-duplicate hex colours (`#6f4e37` / `#6e4d36`) cannot be merged into one token by the agent.
3. A button's background and text left ungrouped: the agent does not recognise them as a `<button>`.
4. Icons drawn as text ("<", "+"): there is no icon and no accessibility.
5. Instance swap keeps the old layer name (`icon/plus` containing a chevron), so the agent may pick the wrong icon.
6. Text without a set line height renders at a different height in the browser.

**Main takeaway:** the quality of the generated code depends directly on how the design file is structured. In both generations the code reproduces Figma visually. But the v1 code is only a picture, while the v2 code is a React app you can maintain, change and adapt. That difference came from the structure the designer gave the file through Auto Layout, variables, components and naming, not from the agent being smarter.

In v2 some icon layers had wrong names, but the agent still produced the correct icons because instances point to their main component. The names were fixed in Figma afterwards.
