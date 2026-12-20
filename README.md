# Harshal Borse — Data Analyst Portfolio & Voice-First AI Assistant

A modern, high-performance personal portfolio website for **Harshal Borse** built with **React, TypeScript, Tailwind CSS, and Framer Motion**, featuring an interactive **Voice-First AI Assistant** powered by the Web Speech API.

---

## 👤 Personal Information
- **Name:** Harshal Borse
- **Role:** Data Analyst
- **Email:** [harshalborse1809@gmail.com](mailto:harshalborse1809@gmail.com)
- **LinkedIn:** [linkedin.com/in/harshal-borse1809](https://www.linkedin.com/in/harshal-borse1809)
- **Core Skills:** Python, SQL, Excel (Advanced), Power BI, Exploratory Data Analysis (EDA)
- **Profile Image:** Authentic, professionally framed portrait in the Hero section (`/images/harshal_borse_hero_blended.jpg`)

---

## 🎙️ Voice-Only AI Portfolio Assistant

The portfolio includes a voice assistant with **ONE prominent microphone orb** in the Hero section, plus a persistent floating orb in the bottom-right corner.

### Available Voice Commands
Visitors can speak (or tap) the following voice commands:
- `"Tell me about Harshal"` → Navigates to About & speaks professional summary.
- `"Show my skills"` → Scrolls to Skills & speaks core analytical competencies (Python, SQL, Excel, Power BI).
- `"Show projects"` → Scrolls to Projects & speaks highlights.
- `"Show experience"` → Scrolls to Experience & describes Snorkel AI RLHF contributions.
- `"Show resume"` → Scrolls to Resume section with in-browser preview and download.
- `"Contact Harshal"` → Scrolls to Contact section with direct email and form.
- `"Open LinkedIn"` → Opens Harshal's LinkedIn profile in a new tab.
- `"Go home"` → Smoothly scrolls back to top.

### Voice-First Architecture
- **Voice Input:** Web Speech API (`SpeechRecognition` / `webkitSpeechRecognition`)
- **Voice Output:** Web Speech Synthesis (`window.speechSynthesis`)
- **Visual Feedback:** Concentric animated sonic rings during listening, multi-bar audio equalizer during speaking, and recognized command confirmation pills.
- **No Text Chat Window:** Pure voice-first interaction without cluttering chat boxes.

---

## 📑 Portfolio Sections
1. **Hero:** Authentic portrait photo, Harshal Borse, Data Analyst, short introduction, action CTAs, and prominent Voice Assistant Orb.
2. **About:** Narrative profile, analytical pillars, and Snorkel AI model alignment background.
3. **Skills:** Categorized skills matrix highlighting Python, SQL, Excel, and Power BI with search and filter tabs.
4. **Projects:** Real-world data analytics projects (Retail Sales BI Dashboard, SevaSetu Donation Platform, AI Evaluation Benchmarks).
5. **Experience:** Snorkel AI Data Development Contractor role, RLHF alignment, and TerminalBench curation.
6. **Resume:** Direct PDF download (`Harshal_Borse_Resume.pdf`, 825 KB) & in-browser modal previewer.
7. **Contact:** Direct email (`harshalborse1809@gmail.com`), LinkedIn, location, and verified inquiry form.

---

## 🚀 How to Run Locally

### Start Development Server
```bash
npm run dev
```
Open [http://localhost:3000/](http://localhost:3000/) (or `http://localhost:3001/`).

### Quick Launch on Windows
Double-click `run.bat` in the root folder.

### Build for Production
```bash
npm run build
```
Optimized assets are emitted to the `dist/` directory, ready for Netlify or Vercel deployment.
