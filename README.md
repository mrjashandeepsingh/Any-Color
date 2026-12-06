# 🎨 Any Color — Random Color Generator (v2.0)

> **🆕 New & Upgraded Version:** This is the newly redesigned **v2.0** release of the Random Color Generator—upgraded from a minimal single-click background changer into a complete, responsive color generator, converter, and palette history tool with **HEX, RGB, and HSL** support.

A sleek, interactive, and fully responsive web application for generating, fine-tuning, converting, and copying colors in real time. Built with zero dependencies using pure HTML, CSS, and Vanilla JavaScript.

---

## ✨ What's New in v2.0

* **6-Color Interactive History Swatches:** Automatically seeds 6 random colors on load and keeps a live FIFO queue of your 6 most recently generated colors. Click any swatch to restore it instantly.
* **Multi-Format Live Conversion (HEX, RGB & HSL):** View and convert every active color simultaneously across all three major CSS color formats.
* **Interactive HSL Sliders:** Fine-tune **Hue (`0°–359°`)**, **Saturation (`0%–100%`)**, and **Lightness (`0%–100%`)** in real time with custom dynamic track fills.
* **Direct HEX Code Input:** Type or paste any 3-digit or 6-digit HEX value (with or without `#`) to preview and convert it immediately.
* **One-Click Copy with Visual Feedback:** Click the **HEX**, **RGB**, or **HSL** display cards to copy the value straight to your clipboard with instant `Copied!` confirmation.
* **Smart Auto-Contrast UI:** Automatically calculates perceived brightness (YIQ luminance) so text and header borders seamlessly switch between black and white for crisp readability on any color.
* **Fully Responsive Design:** Adapts cleanly across desktop, tablet, and mobile screens, with desktop Spacebar shortcut hints and touch-friendly controls on phones.

---

## 🛠️ Tech Stack

* **HTML5** — Semantic structure and range/output controls
* **CSS3** — Custom range slider styling, CSS Grid/Flexbox, responsive media queries, and `user-select` polish
* **JavaScript (ES6+)** — Color space math (`HSL ↔ HEX ↔ RGB`), YIQ luminance contrast calculation, DOM state management, and Clipboard API

---

## 🚀 How to Use

1. **Generate Colors:** Click the **Generate** button (or press `Spacebar` on desktop) to create a new random color and push it to the front of your 6-color swatch history.
2. **Switch Recent Colors:** Click any of the **6 circular swatches** in the preview banner to re-activate a previous color.
3. **Fine-Tune with Sliders:** Drag the **Hue**, **Saturation**, or **Lightness** sliders to dial in the exact shade you want.
4. **Enter a Custom HEX:** Type any valid HEX code (e.g., `#ff5733` or `09f`) into the **HEX code** input box to sync the sliders and formats.
5. **Copy Any Format:** Click the **HEX**, **RGB**, or **HSL** card to copy that color string to your clipboard.

---

## ⌨️ Keyboard Shortcuts

| Key | Action |
|---|---|
| `Spacebar` | Generate a new random color *(desktop; disabled while typing in inputs)* |

---

## 📂 Project Structure

```text
Any-Color/
│
├── index.html      # App layout, color cards, swatches, and HSL range controls
├── style.css       # Dark theme, custom slider tracks, and mobile responsiveness
├── script.js       # Color conversions, history queue, contrast engine, and events
└── README.md       # Project documentation
```

---

## 🔄 Evolution: v1.0 vs. v2.0

| Feature | v1.0 (Previous) | v2.0 (Current) |
|---|---|---|
| Color Formats | HEX only | **HEX, RGB, and HSL** |
| Color Controls | Random click only | **Random + HSL Sliders + Manual HEX Input** |
| Color History | None | **6-slot clickable swatch history** |
| Copy Action | `C` keyboard key | **Click-to-copy cards with `Copied!` feedback** |
| Text Readability | Static text color | **Dynamic black/white YIQ contrast** |
| Device Support | Desktop-focused | **Responsive desktop & mobile layout** |

---

## 🎯 Project Objective

This upgraded version was built to deepen practical mastery of Vanilla JavaScript—specifically color-space conversion algorithms, bidirectional UI state synchronization, perceptual luminance contrast formulas, clipboard API integration, and responsive CSS architecture.

---

## 💡 Future Improvements

* Persist the 6-color history across sessions using `localStorage`.
* Add a color lock toggle to freeze favorite swatches while generating new ones.
* Generate harmonious palettes (complementary, analogous, and triadic schemes).
* Export palettes as CSS custom properties (`:root` variables) or JSON.

---

## 🤝 Contributing

Contributions, issues, and feature suggestions are welcome! Feel free to fork the repository and submit a pull request.

## 📜 License

This project is open-source and available under the MIT License.

---

**Built with ❤️ using HTML, CSS & Vanilla JavaScript.**
