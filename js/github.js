/**
 * ============================================================================
 * GITHUB REST API INTEGRATION & REPOSITORY EXPLORER
 * ============================================================================
 * Reads GitHub username from window.PORTFOLIO_CONFIG.GITHUB_USERNAME.
 * Supports optional ?user=<handle> query parameter for live testing/preview.
 */
(function initGitHubIntegration() {
  const cfg = window.PORTFOLIO_CONFIG || {};
  const urlParams = new URLSearchParams(window.location.search);
  const queryUser = (urlParams.get("user") || "").trim();
  const configuredUser = (cfg.GITHUB_USERNAME || "").trim();
  const username = queryUser || configuredUser;

  const isPlaceholder =
    !username ||
    username.toUpperCase() === "YOUR_GITHUB_USERNAME" ||
    username.includes(" ");

  // DOM References
  const reposContainer = document.getElementById("repos-container");
  const statsBar = document.getElementById("github-stats-bar");
  const toolbar = document.getElementById("repo-toolbar");
  const reposFooter = document.getElementById("repos-footer");
  const showMoreBtn = document.getElementById("show-more-repos-btn");

  const searchInput = document.getElementById("repo-search");
  const langSelect = document.getElementById("repo-language-filter");
  const sortSelect = document.getElementById("repo-sort");

  const ghAvatar = document.getElementById("gh-avatar");
  const ghDisplayName = document.getElementById("gh-display-name");
  const ghHandle = document.getElementById("gh-handle");
  const ghRepoCount = document.getElementById("gh-repo-count");
  const ghStarCount = document.getElementById("gh-star-count");
  const ghFollowerCount = document.getElementById("gh-follower-count");

  const aboutAvatarWrap = document.getElementById("about-avatar-wrap");
  const aboutBio = document.getElementById("about-bio");

  const profileLinks = [
    document.getElementById("nav-github-link"),
    document.getElementById("about-github-btn"),
    document.getElementById("gh-profile-cta"),
    document.getElementById("footer-github-link"),
  ].filter(Boolean);

  if (!reposContainer) return;

  const LANGUAGE_COLORS = {
    Python: "#3572A5",
    JavaScript: "#f1e05a",
    TypeScript: "#3178c6",
    Java: "#b07219",
    Kotlin: "#A97BFF",
    "C++": "#f34b7d",
    C: "#555555",
    HTML: "#e34c26",
    CSS: "#563d7c",
    Dart: "#00B4AB",
    Go: "#00ADD8",
    Rust: "#dea584",
    Jupyter: "#DA5B0B",
    "Jupyter Notebook": "#DA5B0B",
    Shell: "#89e051",
  };

  let allRepos = [];
  let visibleLimit = cfg.MAX_REPOS_INITIAL || 6;

  function setProfileUrls(url) {
    for (const el of profileLinks) {
      el.href = url;
    }
  }

  function escapeHtml(str) {
    const div = document.createElement("div");
    div.textContent = str == null ? "" : String(str);
    return div.innerHTML;
  }

  function showSkeletons() {
    reposContainer.innerHTML = Array.from({ length: 6 })
      .map(() => '<div class="skeleton-card" aria-hidden="true"></div>')
      .join("");
  }

  function showConfigurationCard() {
    setProfileUrls("https://github.com");
    reposContainer.innerHTML = `
      <div class="repo-state-card glass-card">
        <h3>Configure Your GitHub Username</h3>
        <p>
          Open <code class="code-inline">js/config.js</code> and set
          <code class="code-inline">GITHUB_USERNAME</code> to your GitHub handle to automatically load your public repositories, languages, stars, and profile stats.
        </p>
      </div>
    `;
  }

  function showErrorCard(title, message) {
    reposContainer.innerHTML = `
      <div class="repo-state-card glass-card">
        <h3>${escapeHtml(title)}</h3>
        <p>${escapeHtml(message)}</p>
        <button type="button" class="btn btn-secondary btn-sm" id="retry-github-btn">Retry</button>
      </div>
    `;
    const retryBtn = document.getElementById("retry-github-btn");
    if (retryBtn) {
      retryBtn.addEventListener("click", () => loadGitHubData(true));
    }
  }

  function populateLanguageFilter(repos) {
    const langs = Array.from(
      new Set(repos.map((r) => r.language).filter(Boolean))
    ).sort((a, b) => a.localeCompare(b));

    langSelect.innerHTML = '<option value="all">All Languages</option>';
    for (const lang of langs) {
      const opt = document.createElement("option");
      opt.value = lang;
      opt.textContent = lang;
      langSelect.appendChild(opt);
    }
  }

  function getFilteredRepos() {
    const query = (searchInput.value || "").trim().toLowerCase();
    const lang = langSelect.value;
    const sortBy = sortSelect.value;

    const filtered = allRepos.filter((repo) => {
      if (cfg.HIDE_FORKS_BY_DEFAULT && repo.fork) return false;
      if (lang !== "all" && repo.language !== lang) return false;
      if (query) {
        const hay = `${repo.name} ${repo.description || ""} ${repo.language || ""}`.toLowerCase();
        if (!hay.includes(query)) return false;
      }
      return true;
    });

    filtered.sort((a, b) => {
      if (sortBy === "stars") return b.stargazers_count - a.stargazers_count;
      if (sortBy === "forks") return b.forks_count - a.forks_count;
      if (sortBy === "name") return a.name.localeCompare(b.name);
      return new Date(b.updated_at) - new Date(a.updated_at);
    });

    return filtered;
  }

  function renderRepos() {
    const filtered = getFilteredRepos();

    if (filtered.length === 0) {
      reposContainer.innerHTML = `
        <div class="repo-state-card glass-card">
          <h3>No matching repositories</h3>
          <p>Try clearing your search query or selecting a different programming language.</p>
        </div>
      `;
      reposFooter.hidden = true;
      return;
    }

    const slice = filtered.slice(0, visibleLimit);
    reposContainer.innerHTML = slice
      .map((repo) => {
        const langColor = LANGUAGE_COLORS[repo.language] || "#22d3ee";
        const safeName = escapeHtml(repo.name);
        const safeDesc = escapeHtml(
          repo.description || "No description provided."
        );
        const safeUrl = escapeHtml(repo.html_url);
        const hasHomepage =
          repo.homepage && /^https?:\/\//i.test(repo.homepage.trim());

        return `
          <article class="repo-card glass-card">
            <div>
              <div class="repo-card-top">
                <a href="${safeUrl}" class="repo-title" target="_blank" rel="noopener noreferrer">
                  ${safeName}
                </a>
                <span class="repo-visibility">${repo.fork ? "Fork" : "Public"}</span>
              </div>
              <p class="repo-desc">${safeDesc}</p>
            </div>

            <div>
              <div class="repo-meta">
                ${
                  repo.language
                    ? `<span class="repo-lang">
                        <span class="lang-dot" style="background:${langColor};" aria-hidden="true"></span>
                        <span>${escapeHtml(repo.language)}</span>
                      </span>`
                    : ""
                }
                <span class="repo-stat" title="Stars">
                  <svg class="icon-sm" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                  </svg>
                  <span>${repo.stargazers_count}</span>
                </span>
                <span class="repo-stat" title="Forks">
                  <svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                    <circle cx="12" cy="18" r="3"/>
                    <circle cx="6" cy="6" r="3"/>
                    <circle cx="18" cy="6" r="3"/>
                    <path d="M18 9v1a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V9M12 12v3"/>
                  </svg>
                  <span>${repo.forks_count}</span>
                </span>
              </div>

              <div class="repo-links">
                <a href="${safeUrl}" class="repo-link-btn" target="_blank" rel="noopener noreferrer">
                  <span>View Repository</span>
                  <svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                    <path d="M5 12h14M12 5l7 7-7 7" stroke-linecap="round" stroke-linejoin="round"/>
                  </svg>
                </a>
                ${
                  hasHomepage
                    ? `<a href="${escapeHtml(repo.homepage.trim())}" class="repo-demo-btn" target="_blank" rel="noopener noreferrer">Live Demo ↗</a>`
                    : ""
                }
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    reposFooter.hidden = filtered.length <= visibleLimit;
  }

  function applyGitHubData(user, repos) {
    const profileUrl = user.html_url || `https://github.com/${encodeURIComponent(username)}`;
    setProfileUrls(profileUrl);

    if (user.avatar_url && aboutAvatarWrap) {
      aboutAvatarWrap.innerHTML = `<img src="${escapeHtml(user.avatar_url)}" alt="${escapeHtml(user.name || username)} avatar" loading="lazy" />`;
    }
    if (user.bio && aboutBio && !queryUser) {
      aboutBio.textContent = user.bio;
    }

    const totalStars = repos.reduce((sum, r) => sum + (r.stargazers_count || 0), 0);
    if (ghAvatar && user.avatar_url) ghAvatar.src = user.avatar_url;
    if (ghDisplayName) ghDisplayName.textContent = user.name || cfg.DISPLAY_NAME || username;
    if (ghHandle) ghHandle.textContent = `@${user.login || username}`;
    if (ghRepoCount) ghRepoCount.textContent = String(user.public_repos ?? repos.length);
    if (ghStarCount) ghStarCount.textContent = String(totalStars);
    if (ghFollowerCount) ghFollowerCount.textContent = String(user.followers ?? 0);

    statsBar.hidden = false;
    toolbar.hidden = false;

    allRepos = repos;
    populateLanguageFilter(repos);
    renderRepos();
  }

  async function loadGitHubData(bypassCache = false) {
    if (isPlaceholder) {
      showConfigurationCard();
      return;
    }

    const cacheKey = `gh_welcome_cache_${username.toLowerCase()}`;
    if (!bypassCache) {
      try {
        const cachedRaw = sessionStorage.getItem(cacheKey);
        if (cachedRaw) {
          const cached = JSON.parse(cachedRaw);
          if (Date.now() - cached.timestamp < 5 * 60 * 1000) {
            applyGitHubData(cached.user, cached.repos);
            return;
          }
        }
      } catch {
        // Ignore storage access errors
      }
    }

    showSkeletons();

    try {
      const headers = { Accept: "application/vnd.github+json" };
      const [userRes, reposRes] = await Promise.all([
        fetch(`https://api.github.com/users/${encodeURIComponent(username)}`, { headers }),
        fetch(
          `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=100`,
          { headers }
        ),
      ]);

      if (userRes.status === 404) {
        showErrorCard(
          "GitHub User Not Found",
          `Could not find a GitHub account for "${username}". Please verify GITHUB_USERNAME in js/config.js.`
        );
        return;
      }

      if (userRes.status === 403 || reposRes.status === 403) {
        showErrorCard(
          "GitHub API Rate Limit Reached",
          "GitHub's public API rate limit was temporarily reached. Please try again in a few minutes."
        );
        return;
      }

      if (!userRes.ok || !reposRes.ok) {
        throw new Error(`GitHub API error (${userRes.status}/${reposRes.status})`);
      }

      const [user, repos] = await Promise.all([userRes.json(), reposRes.json()]);

      try {
        sessionStorage.setItem(
          cacheKey,
          JSON.stringify({ timestamp: Date.now(), user, repos })
        );
      } catch {
        // Ignore storage quota errors
      }

      applyGitHubData(user, repos);
    } catch {
      showErrorCard(
        "Unable to Load Repositories",
        "Please check your internet connection and try again."
      );
    }
  }

  // Event Listeners
  searchInput.addEventListener("input", () => {
    visibleLimit = cfg.MAX_REPOS_INITIAL || 6;
    renderRepos();
  });

  langSelect.addEventListener("change", () => {
    visibleLimit = cfg.MAX_REPOS_INITIAL || 6;
    renderRepos();
  });

  sortSelect.addEventListener("change", renderRepos);

  if (showMoreBtn) {
    showMoreBtn.addEventListener("click", () => {
      visibleLimit += 6;
      renderRepos();
    });
  }

  loadGitHubData();
})();
