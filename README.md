# GLASSFORGE  
### AI-Inspired Black-and-Gold Glassmorphism UI Card Generator

GlassForge is a **modern, luxury-themed UI card generator** built with **Next.js 16**, **TailwindCSS**, and **Framer Motion**.

Users type a natural-language prompt, click **Generate**, and GlassForge renders a **gold-accented glass UI card** based on the inferred template.

This project is intentionally designed as a **portfolio showpiece** to demonstrate frontend craft, animation skills, design taste, and clean component architecture — while remaining completely **free to run**.

---

## ✨ Live Demo

https://glassforge.felipeicaza.dev/

---

## 📸 Preview

![GlassForge Screenshot](./public/readme/hero.png)

## ✨ Features

### 🎨 Luxury Black-and-Gold Aesthetic

A premium design system inspired by concierge apps and black card UI:

- Space Grotesk heading typography  
- Plus Jakarta Sans body font  
- Glassmorphism with heavy blur and depth  
- Gold accent gradients and glows  
- Radial lighting effects  
- Screenshot-perfect visual hierarchy  

### 🎛 Prompt-Based UI Generation

Users type a natural-language description like:

```text
a finance card with revenue and monthly growth
```

GlassForge infers which UI card template best matches the prompt and renders it in a single, focused card.

### ⚡ Premium Motion Design

Powered by **Framer Motion**:

- Scale + fade transitions  
- Smooth easing curves  
- Non-janky updates (card only updates when clicking **Generate**)  
- Subtle micro-interactions that give “premium product” energy  

### 📦 Four Built-In Templates

Each styled in black-and-gold glassmorphism:

- **Finance** – MRR, expansion, churn, and growth  
- **Weather** – current conditions + mini hourly forecast  
- **Crypto** – BTC price, sentiment, and key metrics  
- **Fitness** – calories, goal, streak, and workout summary  

### 🚀 Zero Backend Required

Everything runs **entirely client-side**:

- No database  
- No auth  
- No API keys required  
- Perfectly suited for static hosting / Vercel

---

## ❌ Why GlassForge Does *Not* Use Real OpenAI Calls

GlassForge has an **AI-inspired UX** (prompt → generated UI), but intentionally avoids real OpenAI or LLM calls by default.

### 1. Public Demos + Real LLM = Surprise Bills

If this were wired to OpenAI out of the box:

- Anyone hitting the demo would trigger paid requests  
- Traffic spikes (e.g. from a post going mildly viral) could burn through credits  
- You’d need to add rate limiting, auth, and monitoring to stay safe  

For a **public portfolio project**, that’s unnecessary operational overhead.

### 2. Deployment Simplicity

Real LLM integration also adds:

- Environment variable setup  
- Secret management  
- Server-side routes  
- Error handling for third-party calls  

That all reduces the “clone and deploy in 2 minutes” experience that a portfolio piece should have.

### 3. Zero-Cost, Permanent Demo

By keeping all logic on the client, GlassForge can live:

- On the free tier of Vercel  
- With no dependency on external services  
- With no chance of surprise charges  

To support this, GlassForge uses a **local, keyword-based classifier**:

```ts
if (text.includes("finance")) return "finance";
if (text.includes("weather")) return "weather";
if (text.includes("crypto")) return "crypto";
if (text.includes("fitness")) return "fitness";
```

This delivers an **AI-flavored** interaction model without any ongoing cost.

---

## 🔄 Optional: Enabling Real AI (OpenAI Integration)

If you *do* want to turn this into a “real” AI-powered generator, the path is already laid out.

The project includes a commented, example API route:

```text
app/api/generate-card/route.ts
```

You can:

1. Add `OPENAI_API_KEY` to `.env.local`  
2. Uncomment the `fetch("https://api.openai.com/v1/chat/completions")` block  
3. Swap the local classifier for the API response  

That will turn GlassForge into a **model-backed classifier** that decides which template to render from arbitrary user prompts.

By default, this is **disabled** to keep the demo free, safe, and zero-config.

---

## 🧱 Tech Stack

| Layer      | Technology                               |
|-----------|-------------------------------------------|
| Framework | Next.js 16 (App Router)                   |
| Styling   | TailwindCSS + light custom CSS in globals |
| Animation | Framer Motion                             |
| Fonts     | Space Grotesk (display), Plus Jakarta Sans (body) |
| State     | Local React state                         |
| Hosting   | Vercel-ready                              |

---

## 🗂 Project Structure

```text
src/
  app/
    page.tsx               # Main UI & prompt → template logic
    layout.tsx             # Global fonts + layout shell
  components/
    glassforge/
      CardPreview.tsx      # Animated card renderer + template switch
  lib/
    glassforgeTemplates.ts # Template definitions + keyword classifier

public/
  favicon.ico
```

---

## 🧠 Architecture Overview

### 1. Prompt Input

- `prompt`: what the user is currently typing  
- `activePrompt`: the last prompt that was actually generated  

The card **does not update on every keystroke**. It only changes when the user explicitly clicks **Generate**, which avoids jitter and feels intentional.

### 2. Generate Flow

1. User clicks **Generate**  
2. Current `prompt` is copied into `activePrompt`  
3. A lightweight classifier maps the text → `templateId`  
4. `CardPreview` renders the correct template with Framer Motion

### 3. Template Rendering

Templates are defined via metadata in `glassforgeTemplates.ts`:

- `id`  
- `label`  
- `description`  
- `accentClass` (gradient)  

and mapped to React components in `CardPreview.tsx`:

- `FinanceContent`  
- `WeatherContent`  
- `CryptoContent`  
- `FitnessContent`  

Adding a new template is as simple as:

1. Creating a new `<NewTemplateContent />` component  
2. Registering it in `glassforgeTemplates.ts`  
3. Adding it to the `GeneratedCard` switch

### 4. Motion & Aesthetic

- The container uses dark glass with strong blur and subtle gradient glows  
- Each card animates in with a scale+fade, tuned easing, and gold glows  
- The layout is designed to look good on both desktop and mobile, with screenshot-friendly spacing

---

## 📱 Mobile UX

The layout uses:

- `min-h-dvh` to handle mobile browser chrome correctly  
- Top-aligned content on small screens (`items-start`)  
- Centered content on larger breakpoints (`md:items-center`)  
- Generous padding so shadows and glows are never cut off

---

## 🧪 Running Locally

```bash
npm install
npm run dev
```

Then open:

```text
http://localhost:3000
```

---

## 🚀 Deploying to Vercel

1. Push the repo to GitHub  
2. In Vercel, click **New Project** → Import the repo  
3. Use the default Next.js settings  
4. Deploy

No environment variables are required unless you enable OpenAI.

---

## 🔧 Extending GlassForge

You can extend the app by adding more templates, for example:

- E-commerce product card  
- Analytics KPI card  
- Travel destination card  
- Music player card  
- Event / conference preview  
- Social profile / creator stats  

**Steps to add a template:**

1. Create a new template component in `src/components/glassforge/`  
2. Add a new `TemplateId` + metadata entry in `glassforgeTemplates.ts`  
3. Add a case in `GeneratedCard` to render the new template

---

## 📝 License

MIT

---

## ⭐ Why This Project Exists

GlassForge is built as a compact but expressive demonstration of:

- Frontend engineering skill (Next.js + TypeScript + TailwindCSS)  
- Visual design sense (black-and-gold glassmorphism, type pairing)  
- Motion design (Framer Motion transitions and micro-interactions)  
- Product judgment (AI-inspired UX without forcing API costs)  
- Clean, extensible architecture  
