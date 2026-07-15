# VITALS — Bio-Diagnostic Interface

> **Official Live Demo:** [vitals-gamma.vercel.app](https://vitals-gamma.vercel.app/)
>
> *"You're not flying a ship, you're treating a patient."*

**VITALS** is a cinematic, scroll-driven storytelling landing page illustrating a high-concept medical dashboard for the living bioship **Solace**. While traditional space frontier projects feature steering controls, reactor thrusters, and tactical weapons, VITALS reframes the dashboard into a medical monitor. The Physician is a hybrid doctor-engineer diagnosing the ship's stress, symptoms, and organic failures.

---

> [!IMPORTANT]
> **Desktop View Recommended:**
> This landing page utilizes advanced 3D particle physics (Three.js/WebGL), complex scroll-bound pinning (GSAP ScrollTrigger), and custom horizontal timeline tracks designed specifically for **Desktop widescreen displays**. For the most fluid, high-fidelity experience, please view this page on a desktop browser.

---

## 🌟 The Originality Hook

### Standard Space Panels vs. VITALS
*   **The Vessel:** Instead of mechanical spacecraft with cold metal hulls and reactor cores, **Solace** is a living organism grown from stellar coral that breathes, ages, and regenerates its own skin.
*   **The Dashboard:** Classic steering columns, weapon grids, and throttle controls are replaced by **electrocardiogram (ECG) waveforms, medical charts, neural feeds, and vital diagnostic monitors**.
*   **Your Role:** You are the **Ship's Physician**—balancing resource allocation, treating lesions, healing neural memory drift, and maintaining refugee morale instead of steering thrusters.

## 🧬 Live Systems Monitored

1.  🫀 **Engine Heartbeat** — faltering cardiac rhythm pumping plasma.
2.  🛡️ **Hull Skin Integrity** — self-healing bio-hull experiencing expanding lesions.
3.  🧠 **Neural Memory Core** — memory drift forgetting star navigation files.
4.  ⚡ **Fuel Digestion** — metabolic saturation converting stellar dust.
5.  🔬 **Immune Shield Response** — weakened cellular barriers allowing micro-debris leaks.

---

## 🛠️ Technology Stack

*   **Framework:** React 19 + Vite
*   **3D Space Background:** Three.js via `@react-three/fiber` & `@react-three/drei` (glowing core, rotating spiral arms, additive blending nebulas)
*   **Scroll Animations:** GSAP + ScrollTrigger (custom timeline pinning and horizontal scrolling)
*   **Styling:** Modular Vanilla CSS (high-contrast text tokens, glassmorphism UI, glowing drop-shadows)
*   **Fonts:** Orbitron (Sci-Fi displays) & Inter (Clean reading)

---

## 🚀 Running the Project Locally

### 1. Install Dependencies
```bash
npm install
```

### 2. Launch Local Dev Server
```bash
npm run dev
```
*Vite will compile modules and host the page on your local server (usually `http://localhost:5173` or `http://localhost:5174`).*

### 3. Build for Production
```bash
npm run build
```
*Outputs minified assets to the `/dist` directory.*
