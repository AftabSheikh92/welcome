# Aftab's Interactive GitHub Welcome Experience

A futuristic, mobile-first, interactive personal GitHub welcome website featuring a dark glassmorphism UI, animated neural particles, a natural female AI voice introduction with a real-time sound-wave visualizer, and live GitHub REST API repository integration.

<!-- GITDIAGRAM:START -->
## 🏗️ Architecture

```mermaid
flowchart TD

subgraph group_welcome_experience["Welcome experience"]
  node_welcome_page["Welcome page<br/>[index.html]"]
end

subgraph group_site_interactions["Site interactions"]
  node_portfolio_configuration["Portfolio configuration<br/>[config.js]"]
  node_navigation_and_profile_presentation["Navigation and profile presentation<br/>[main.js]"]
  node_particle_animation["Particle animation<br/>[particles.js]"]
  node_typing_effect["Typing effect<br/>[typing.js]"]
  node_voice_introduction["Voice introduction<br/>[voice.js]"]
end

subgraph group_github_explorer["GitHub explorer"]
  node_github_repository_explorer["GitHub repository explorer<br/>[github.js]"]
end

node_visitor(("Visitor"))
node_github_rest_api{{"GitHub REST API"}}

node_visitor -->|"opens page"| node_welcome_page
node_welcome_page -->|"loads configuration"| node_portfolio_configuration
node_welcome_page -->|"loads site interactions"| node_navigation_and_profile_presentation
node_welcome_page -->|"starts particles"| node_particle_animation
node_welcome_page -->|"animates text"| node_typing_effect
node_welcome_page -->|"initializes voice"| node_voice_introduction
node_welcome_page -->|"starts repository explorer"| node_github_repository_explorer
node_navigation_and_profile_presentation -->|"reads portfolio details"| node_portfolio_configuration
node_voice_introduction -->|"reads voice script"| node_portfolio_configuration
node_github_repository_explorer -->|"reads GitHub username"| node_portfolio_configuration
node_github_repository_explorer -->|"fetches profile and repositories"| node_github_rest_api

click node_welcome_page "https://github.com/AftabSheikh92/welcome/blob/main/index.html"
click node_portfolio_configuration "https://github.com/AftabSheikh92/welcome/blob/main/js/config.js"
click node_navigation_and_profile_presentation "https://github.com/AftabSheikh92/welcome/blob/main/js/main.js"
click node_particle_animation "https://github.com/AftabSheikh92/welcome/blob/main/js/particles.js"
click node_typing_effect "https://github.com/AftabSheikh92/welcome/blob/main/js/typing.js"
click node_voice_introduction "https://github.com/AftabSheikh92/welcome/blob/main/js/voice.js"
click node_github_repository_explorer "https://github.com/AftabSheikh92/welcome/blob/main/js/github.js"

classDef toneNeutral fill:#f8fafc,stroke:#334155,stroke-width:1.5px,color:#0f172a
classDef toneBlue fill:#dbeafe,stroke:#2563eb,stroke-width:1.5px,color:#172554
classDef toneAmber fill:#fef3c7,stroke:#d97706,stroke-width:1.5px,color:#78350f
classDef toneMint fill:#dcfce7,stroke:#16a34a,stroke-width:1.5px,color:#14532d
classDef toneRose fill:#ffe4e6,stroke:#e11d48,stroke-width:1.5px,color:#881337
classDef toneIndigo fill:#e0e7ff,stroke:#4f46e5,stroke-width:1.5px,color:#312e81
classDef toneTeal fill:#ccfbf1,stroke:#0f766e,stroke-width:1.5px,color:#134e4a
class node_welcome_page toneBlue
class node_portfolio_configuration,node_navigation_and_profile_presentation,node_particle_animation,node_typing_effect,node_voice_introduction toneAmber
class node_github_repository_explorer,node_github_rest_api toneMint
class node_visitor toneIndigo
```

[Open in GitDiagram](https://gitdiagram.com/AftabSheikh92/welcome)
<!-- GITDIAGRAM:END -->

## Features

- **Animated Welcome Screen**: Smooth fade-ins, animated gradient orbs, interactive particle network, typing effect, and glassmorphic cards.
- **Female AI Voice Introduction**:
  - Uses the browser's **Web Speech API (`SpeechSynthesis`)** with smart female voice selection across macOS, Windows, iOS, and Android.
  - Optional support for a custom pre-generated audio file (`assets/audio/intro.mp3`) with Web Audio API `AnalyserNode` frequency visualization.
  - Real-time animated `<canvas>` sound-wave visualizer.
  - Full playback controls: **Listen**, **Play**, **Pause**, **Resume**, **Replay**, **Stop**, and **Mute/Unmute**.
  - Respects visitor privacy and UX: never auto-plays without user interaction and automatically stops speech when leaving the page.
- **About Me & Focus Areas**: Highlights Aftab's role and 7 core interests (AI, Machine Learning, Software Development, Web Development, Android Development, IoT, and AI-Powered Applications).
- **Live GitHub Integration**: Fetches public profile stats, repositories, languages, stars, and forks via GitHub's public REST API with search, language filtering, and sorting.
- **Zero Backend / Free Hosting**: Pure HTML5, CSS3, and vanilla JavaScript — ready for **GitHub Pages** over HTTPS.

---

## Quick Configuration (1 Step)

Open [`js/config.js`](js/config.js) and replace `"YOUR_GITHUB_USERNAME"` with your actual GitHub username:

```js
window.PORTFOLIO_CONFIG = {
  GITHUB_USERNAME: "your-actual-username",
  // ...
};
```

*(Optional)* If you want to use a studio-generated female voiceover instead of the browser's Web Speech API, place your MP3 at `assets/audio/intro.mp3` and set `USE_CUSTOM_AUDIO: true` in `js/config.js`.

---

## Project Structure

```text
aftab-github-welcome/
├── index.html                      # Semantic HTML5, SEO & Open Graph metadata
├── css/
│   └── styles.css                  # Mobile-first dark futuristic glassmorphism styles
├── js/
│   ├── config.js                   # Single configurable GITHUB_USERNAME & voice script
│   ├── particles.js                # 60fps Canvas floating particle network
│   ├── typing.js                   # Animated hero typing effect
│   ├── voice.js                    # Female AI voice engine & sound-wave visualizer
│   ├── github.js                   # GitHub REST API client, search, filter & sort
│   └── main.js                     # Mobile nav drawer & scroll reveal animations
├── assets/
│   ├── favicon.svg                 # Custom SVG emblem
│   └── audio/
│       └── README.md               # Optional custom audio guide
├── .github/
│   └── workflows/
│       └── deploy.yml              # Automated GitHub Pages deployment workflow
├── .nojekyll                       # Disables Jekyll processing on GitHub Pages
└── README.md
```

---

## Publishing to GitHub Pages (Free HTTPS URL)

### Option A: User Site (`https://<username>.github.io`) — Recommended

1. Create a new public repository on GitHub named **`<username>.github.io`** (replace `<username>` with your exact GitHub username).
2. Update `GITHUB_USERNAME` in `js/config.js`, then push this project:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Aftab's Interactive GitHub Welcome Experience"
   git branch -M main
   git remote add origin https://github.com/<username>/<username>.github.io.git
   git push -u origin main
   ```
3. In your GitHub repository, go to **Settings → Pages**.
4. Under **Build and deployment → Source**, select **GitHub Actions**.
5. The included `.github/workflows/deploy.yml` workflow will automatically deploy your site to **`https://<username>.github.io`**.

### Option B: Project Site (`https://<username>.github.io/welcome`)

1. Create a public repository named e.g. `welcome` (or `aftab-github-welcome`).
2. Push this project to the `main` branch and enable **Settings → Pages → Source: GitHub Actions**.
3. Your site will be live at `https://<username>.github.io/welcome/`.

---

## Adding the Welcome Website Link to Your GitHub Profile README

1. Create (or open) your special profile repository named **`<username>/<username>`** (same name as your GitHub username) and edit its `README.md`.
2. Add a prominent welcome banner/badge linking to your live HTTPS URL:

```markdown
<div align="center">

# 👋 Welcome to Aftab's GitHub!

**Where Code Meets Creativity & Intelligence.**

[![🎙️ Launch Interactive Welcome Experience](https://img.shields.io/badge/🎙️_Launch_Interactive_Welcome-06b6d4?style=for-the-badge&logo=github&logoColor=white)](https://<username>.github.io)

*Click above to hear my AI voice introduction and explore my projects!*

</div>
```

3. Commit the `README.md` — visitors to `https://github.com/<username>` will now see your interactive welcome link right at the top of your profile!

---

## Local Testing

Run any static HTTP server in the project root:

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080` in your browser. You can also preview any GitHub user without editing `js/config.js` by visiting `http://localhost:8080/?user=octocat`.
