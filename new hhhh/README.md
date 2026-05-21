# CLASSIC COMPUTERS | Wholesale 3D Tech Showroom

![System Status](https://img.shields.io/badge/SYSTEMS-NOMINAL-00dce6?style=for-the-badge&logo=opsgenie)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-000000?style=for-the-badge)

Welcome to the **Classic Computers Wholesale 3D Tech Showroom** repository. This project serves as a futuristic, glassmorphic digital terminal for enterprise computing procurement, bulk hardware provisioning, and high-fidelity computing systems.

---

## 🪐 Architectural Design & Aesthetic

The design system is engineered to evoke the atmosphere of a high-end, 3D tech showroom. It targets wholesale buyers who value technical precision, reliability, and cutting-edge hardware. The aesthetic is a sophisticated blend of **Glassmorphism** and **Futuristic Minimalism**, utilizing deep blacks, structural grid patterns, and high-contrast neon accents to create a sense of infinite digital space.

### Color Palette
- **Surface (Obsidian Void):** `#000000` / `#131313`
- **Primary (Neon Cyan):** `#00dce6` / `#00f3ff` (Used for active states, terminal highlights, and glowing indicators)
- **Secondary (Silver Metallic):** `#c6c6c6` (Borders, hardware-inspired accents)
- **Containers (Translucent Glass):** `#1f1f1f` with 20px-40px backdrop blur

### Typography
- **Sora:** Display typeface for headers and product titles.
- **Geist:** Clean, neutral body reading experience.
- **JetBrains Mono:** Reserved for technical specifications, SKUs, and terminal interfaces.

---

## 📁 Repository Structure

```graphql
classic_computer_3d_showroom/
├── index.html          # Showroom / Main Landing Page
├── inventory.html      # Live Hardware Inventory & Filtering
├── services.html       # Enterprise Solutions & SLA Protocols
├── about.html          # Company History & Executive Nodes
├── contact.html        # Uplink Terminal & Secure Facility Map
├── DESIGN.md           # Core Design Tokens & Architectural Spec
└── .gitignore          # Git configuration
```

---

## 🚀 Features & Capabilities

1. **Fluid Glassmorphic Navigation:** Fixed top header with ceiling-mounted holographic active state indicators (`border-t-2 border-primary-fixed-dim`).
2. **Interactive Terminal Forms:** Client-side validation and simulated encrypted uplink transmission on the contact interface.
3. **Dynamic Inventory Filtering:** Categorized product matrices covering Gaming, Enterprise, Education, and Creative hardware tiers.
4. **Responsive Grid Layouts:** Optimized for 12-column desktop cinematic displays down to 4-column mobile viewports.
5. **Showroom Micro-interactions:** Outer-glow hover states (`box-shadow: 0 0 20px rgba(0,243,255,0.4)`) and chamfered technical badges.

---

## 🛠️ Development & Deployment

To run this project locally, simply open any of the core HTML files in a modern web browser, or serve the directory using a local web server:

```bash
# Using Python 3 built-in http.server
python -m http.server 8000

# Using Node.js npx serve
npx serve .
```

Visit `http://localhost:8000` to access the terminal interface.

---

## 🤝 Pull Request (PR) Guidelines

When submitting a Pull Request to this repository, please ensure your changes adhere to the established design system:
- **Maintain Glassmorphism:** Ensure all new containers utilize the correct backdrop blur and silver-to-transparent borders.
- **Semantic Tags:** Use proper HTML5 semantic hierarchy (`<header>`, `<main>`, `<section>`, `<footer>`).
- **Typography Consistency:** Keep technical specifications wrapped in `font-label-spec` (JetBrains Mono).

```text
© 2024 CLASSIC COMPUTER WHOLESALE. ALL SYSTEMS NOMINAL.
```
