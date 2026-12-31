# Aftab's Interactive GitHub Welcome Experience

A futuristic, mobile-first, interactive personal GitHub welcome website featuring a dark glassmorphism UI, animated neural particles, a natural female AI voice introduction with a real-time sound-wave visualizer, and live GitHub REST API repository integration.

<!-- GITDIAGRAM:START -->
## 🏗️ Architecture

```mermaid
flowchart TD

subgraph group_welcome_experience["Welcome experience"]
  node_welcome_page["Welcome page<br/>[index.html]"]
  node_site_interactions["Site interactions<br/>[main.js]"]
  node_particle_animation["Particle animation<br/>[particles.js]"]
  node_typing_effect["Typing effect<br/>[typing.js]"]
end

subgraph group_personalization["Personalization"]
  node_portfolio_configuration["Portfolio configuration<br/>[config.js]"]
end

subgraph group_repository_explorer["Repository explorer"]
  node_github_integration["GitHub integration<br/>[github.js]"]
end

subgraph group_voice_introduction["Voice introduction"]
  node_voice_playback["Voice playback<br/>[voice.js]"]
end

node_visitor(("Visitor"))
node_github_rest_api{{"GitHub REST API"}}
node_browser_speech_synthesis{{"Browser Speech Synthesis"}}

node_visitor -->|"opens page"| node_welcome_page
node_visitor -->|"interacts with page"| node_site_interactions
node_visitor -->|"explores repositories"| node_github_integration
node_visitor -->|"requests introduction"| node_voice_playback
node_welcome_page -->|"loads settings"| node_portfolio_configuration
node_welcome_page -->|"initializes interactions"| node_site_interactions
node_welcome_page -->|"initializes repository explorer"| node_github_integration
node_welcome_page -->|"animates background"| node_particle_animation
node_welcome_page -->|"types welcome text"| node_typing_effect
node_welcome_page -->|"initializes voice controls"| node_voice_playback
node_site_interactions -->|"reads profile settings"| node_portfolio_configuration
node_github_integration -->|"reads GitHub settings"| node_portfolio_configuration
node_github_integration -->|"fetches repositories"| node_github_rest_api
node_voice_playback -->|"reads voice script"| node_portfolio_configuration
node_voice_playback -->|"speaks introduction"| node_browser_speech_synthesis

click node_welcome_page "https://github.com/AftabSheikh92/welcome/blob/main/index.html"
click node_site_interactions "https://github.com/AftabSheikh92/welcome/blob/main/js/main.js"
click node_particle_animation "https://github.com/AftabSheikh92/welcome/blob/main/js/particles.js"
click node_typing_effect "https://github.com/AftabSheikh92/welcome/blob/main/js/typing.js"
click node_portfolio_configuration "https://github.com/AftabSheikh92/welcome/blob/main/js/config.js"
click node_github_integration "https://github.com/AftabSheikh92/welcome/blob/main/js/github.js"
click node_voice_playback "https://github.com/AftabSheikh92/welcome/blob/main/js/voice.js"

classDef toneNeutral fill:#f8fafc,stroke:#334155,stroke-width:1.5px,color:#0f172a
classDef toneBlue fill:#dbeafe,stroke:#2563eb,stroke-width:1.5px,color:#172554
classDef toneAmber fill:#fef3c7,stroke:#d97706,stroke-width:1.5px,color:#78350f
classDef toneMint fill:#dcfce7,stroke:#16a34a,stroke-width:1.5px,color:#14532d
classDef toneRose fill:#ffe4e6,stroke:#e11d48,stroke-width:1.5px,color:#881337
classDef toneIndigo fill:#e0e7ff,stroke:#4f46e5,stroke-width:1.5px,color:#312e81
classDef toneTeal fill:#ccfbf1,stroke:#0f766e,stroke-width:1.5px,color:#134e4a
class node_welcome_page,node_site_interactions,node_particle_animation,node_typing_effect,node_browser_speech_synthesis toneBlue
class node_portfolio_configuration toneAmber
class node_github_integration,node_github_rest_api toneMint
class node_voice_playback toneRose
class node_visitor toneIndigo
```

[Open in GitDiagram](https://gitdiagram.com/AftabSheikh92/welcome)
<!-- GitDiagram source 124a4fc86a2fba09444b15ed4feb584c47868b9b33975f15db20487654beafd2 -->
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
