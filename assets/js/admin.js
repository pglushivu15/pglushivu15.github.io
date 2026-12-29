/* ============================================================================
   PRIVATE ADMIN PORTAL — AI JOBS STATION
   - Username + Password gate (SHA-256 verified)
   - Direct GitHub API publisher for Jobs, PDF Uploads, and Videos
   ============================================================================ */

(function () {
  const REPO_OWNER = "pglushivu15";
  const REPO_NAME = "pglushivu15.github.io";
  const CONTENT_PATH = "data/content.json";

  // SHA-256 of "pglushivu15:Station@2026"
  const CRED_HASH = "7b59938aba08c08f1401c16f990647ea8667e57adc6b1acdaf6ccc26e4dce83d";
  const SESSION_KEY = "ajs_admin_authed_v1";
  const TOKEN_KEY = "ajs_gh_publish_token_v1";

  let liveContent = null;
  let contentSha = null;

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  async function sha256Hex(text) {
    const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
    return Array.from(new Uint8Array(buf))
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("");
  }

  function showStatus(msg, type = "info") {
    const el = document.getElementById("status-banner");
    if (!el) return;
    el.className = `alert alert-${type}`;
    el.textContent = msg;
    el.style.display = "block";
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function getToken() {
    return localStorage.getItem(TOKEN_KEY) || "";
  }

  function updateTokenBanner() {
    const warn = document.getElementById("token-warning");
    if (warn) warn.style.display = getToken() ? "none" : "block";
  }

  // --- Base64 UTF-8 Helpers ---
  function utf8ToBase64(str) {
    const bytes = new TextEncoder().encode(str);
    let binary = "";
    bytes.forEach((b) => (binary += String.fromCharCode(b)));
    return btoa(binary);
  }

  function arrayBufferToBase64(buffer) {
    const bytes = new Uint8Array(buffer);
    let binary = "";
    const chunkSize = 0x8000;
    for (let i = 0; i < bytes.length; i += chunkSize) {
      binary += String.fromCharCode.apply(null, bytes.subarray(i, i + chunkSize));
    }
    return btoa(binary);
  }

  // --- GitHub API Helpers ---
  async function fetchLiveContent() {
    const token = getToken();
    if (token) {
      const res = await fetch(
        `https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}/contents/${CONTENT_PATH}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/vnd.github+json"
          },
          cache: "no-store"
        }
      );
      if (res.ok) {
        const data = await res.json();
        contentSha = data.sha;
        const decoded = new TextDecoder().decode(
          Uint8Array.from(atob(data.content.replace(/\n/g, "")), (c) => c.charCodeAt(0))
        );
        liveContent = JSON.parse(decoded);
        return;
      }
    }

    // Fallback read from public JSON
    const pub = await fetch(`${CONTENT_PATH}?v=${Date.now()}`, { cache: "no-store" });
    liveContent = await pub.json();
  }

  async function saveContentToGitHub(commitMessage) {
    const token = getToken();
    if (!token) {
      showStatus("Please connect your GitHub Token in the Publishing Setup tab first.", "error");
      return false;
    }

    // Ensure we have latest SHA before writing
    if (!contentSha) {
      await fetchLiveContent();
    }

    const today = new Date().toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric"
    });
    liveContent.brand.updatedAt = today;

    const payload = {
      message: commitMessage,
      content: utf8ToBase64(JSON.stringify(liveContent, null, 2)),
      sha: contentSha
    };

    const res = await fetch(
      `https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}/contents/${CONTENT_PATH}`,
      {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/vnd.github+json",
          "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
      }
    );

    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      showStatus(`Publish failed: ${err.message || res.statusText}`, "error");
      return false;
    }

    const updated = await res.json();
    contentSha = updated.content.sha;
    return true;
  }

  async function uploadBinaryFileToGitHub(repoPath, base64Content, commitMessage) {
    const token = getToken();
    if (!token) {
      showStatus("Please connect your GitHub Token in the Publishing Setup tab first.", "error");
      return false;
    }

    // Check if file already exists to get sha
    let existingSha = null;
    const check = await fetch(
      `https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}/contents/${repoPath}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/vnd.github+json"
        }
      }
    );
    if (check.ok) {
      const existing = await check.json();
      existingSha = existing.sha;
    }

    const body = {
      message: commitMessage,
      content: base64Content
    };
    if (existingSha) body.sha = existingSha;

    const res = await fetch(
      `https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}/contents/${repoPath}`,
      {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/vnd.github+json",
          "Content-Type": "application/json"
        },
        body: JSON.stringify(body)
      }
    );

    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      showStatus(`File upload failed: ${err.message || res.statusText}`, "error");
      return false;
    }
    return true;
  }

  // --- Render Admin Lists ---
  function renderAdminLists() {
    if (!liveContent) return;

    const jobsEl = document.getElementById("admin-jobs-list");
    if (jobsEl) {
      jobsEl.innerHTML = liveContent.jobs
        .map(
          (j) => `
        <div class="job-card">
          <div class="job-info">
            <h3 style="margin:0 0 2px;">${escapeHtml(j.title)}</h3>
            <div class="job-company" style="margin:0;">${escapeHtml(j.company)} • ${escapeHtml(j.category)} • ${escapeHtml(j.postedDate)}</div>
          </div>
          <div class="job-cta">
            <a class="btn btn-secondary btn-sm" href="${escapeHtml(j.applyUrl)}" target="_blank" rel="noopener noreferrer">Open Link</a>
            <button class="btn btn-danger btn-sm" data-del-job="${escapeHtml(j.id)}" type="button">Delete</button>
          </div>
        </div>`
        )
        .join("");

      jobsEl.querySelectorAll("[data-del-job]").forEach((btn) => {
        btn.addEventListener("click", async () => {
          const id = btn.dataset.delJob;
          liveContent.jobs = liveContent.jobs.filter((j) => j.id !== id);
          if (await saveContentToGitHub(`Remove job ${id}`)) {
            renderAdminLists();
            showStatus("Job removed from live site (updates in ~30 seconds).", "success");
          }
        });
      });
    }

    const pdfsEl = document.getElementById("admin-pdfs-list");
    if (pdfsEl) {
      pdfsEl.innerHTML = liveContent.pdfs
        .map(
          (p) => `
        <div class="job-card">
          <div class="job-info">
            <h3 style="margin:0 0 2px;">${escapeHtml(p.title)}</h3>
            <div class="job-company" style="margin:0;">${escapeHtml(p.category)} • <code>${escapeHtml(p.fileUrl)}</code></div>
          </div>
          <div class="job-cta">
            <a class="btn btn-secondary btn-sm" href="${escapeHtml(p.fileUrl)}" target="_blank" rel="noopener noreferrer">View</a>
            <button class="btn btn-danger btn-sm" data-del-pdf="${escapeHtml(p.id)}" type="button">Delete</button>
          </div>
        </div>`
        )
        .join("");

      pdfsEl.querySelectorAll("[data-del-pdf]").forEach((btn) => {
        btn.addEventListener("click", async () => {
          const id = btn.dataset.delPdf;
          liveContent.pdfs = liveContent.pdfs.filter((p) => p.id !== id);
          if (await saveContentToGitHub(`Remove prep material ${id}`)) {
            renderAdminLists();
            showStatus("Material removed from Prep Vault (updates in ~30 seconds).", "success");
          }
        });
      });
    }

    const vidsEl = document.getElementById("admin-videos-list");
    if (vidsEl) {
      vidsEl.innerHTML = liveContent.videos
        .map(
          (v) => `
        <div class="job-card">
          <div class="job-info">
            <h3 style="margin:0 0 2px;">${escapeHtml(v.title)}</h3>
            <div class="job-company" style="margin:0;">${escapeHtml(v.channel)} • ${escapeHtml(v.platform)}</div>
          </div>
          <div class="job-cta">
            <a class="btn btn-secondary btn-sm" href="${escapeHtml(v.url)}" target="_blank" rel="noopener noreferrer">Open</a>
            <button class="btn btn-danger btn-sm" data-del-vid="${escapeHtml(v.id)}" type="button">Delete</button>
          </div>
        </div>`
        )
        .join("");

      vidsEl.querySelectorAll("[data-del-vid]").forEach((btn) => {
        btn.addEventListener("click", async () => {
          const id = btn.dataset.delVid;
          liveContent.videos = liveContent.videos.filter((v) => v.id !== id);
          if (await saveContentToGitHub(`Remove video ${id}`)) {
            renderAdminLists();
            showStatus("Video removed from live site.", "success");
          }
        });
      });
    }
  }

  // --- Show Dashboard ---
  async function enterDashboard() {
    document.getElementById("login-view").style.display = "none";
    document.getElementById("dashboard-view").style.display = "block";
    updateTokenBanner();
    await fetchLiveContent();
    renderAdminLists();
  }

  // --- Bind Events ---
  document.getElementById("login-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const user = document.getElementById("admin-username").value.trim();
    const pass = document.getElementById("admin-password").value;
    const hash = await sha256Hex(`${user}:${pass}`);
    if (hash === CRED_HASH) {
      sessionStorage.setItem(SESSION_KEY, "1");
      document.getElementById("login-error").style.display = "none";
      enterDashboard();
    } else {
      const err = document.getElementById("login-error");
      err.textContent = "Incorrect username or password. Please try again.";
      err.style.display = "block";
    }
  });

  document.getElementById("logout-btn").addEventListener("click", () => {
    sessionStorage.removeItem(SESSION_KEY);
    location.reload();
  });

  // Tabs
  document.querySelectorAll(".admin-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".admin-tab").forEach((t) => t.classList.remove("active"));
      document.querySelectorAll(".tab-panel").forEach((p) => (p.style.display = "none"));
      tab.classList.add("active");
      document.getElementById(tab.dataset.tab).style.display = "block";
    });
  });

  // Publish Job Form
  document.getElementById("add-job-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const btn = document.getElementById("publish-job-btn");
    btn.disabled = true;
    btn.textContent = "Publishing...";

    await fetchLiveContent();
    const newJob = {
      id: "job-" + Date.now(),
      title: document.getElementById("j-title").value.trim(),
      company: document.getElementById("j-company").value.trim(),
      applyUrl: document.getElementById("j-url").value.trim(),
      category: document.getElementById("j-category").value,
      location: document.getElementById("j-location").value.trim(),
      batch: document.getElementById("j-batch").value.trim(),
      salary: document.getElementById("j-salary").value.trim(),
      postedDate: "Today"
    };

    liveContent.jobs.unshift(newJob);
    const ok = await saveContentToGitHub(`Add job: ${newJob.title} at ${newJob.company}`);
    btn.disabled = false;
    btn.textContent = "Publish Job Live";

    if (ok) {
      e.target.reset();
      renderAdminLists();
      showStatus(`Published "${newJob.title}" at ${newJob.company}! It will appear on the public site within ~30 seconds.`, "success");
    }
  });

  // Upload PDF Form
  document.getElementById("upload-pdf-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const fileInput = document.getElementById("p-file");
    const file = fileInput.files[0];
    if (!file) return;

    const btn = document.getElementById("upload-pdf-btn");
    btn.disabled = true;
    btn.textContent = "Uploading file...";

    const safeName = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9._-]/g, "_")}`;
    const repoPath = `assets/pdfs/${safeName}`;
    const buf = await file.arrayBuffer();
    const b64 = arrayBufferToBase64(buf);

    const uploaded = await uploadBinaryFileToGitHub(repoPath, b64, `Upload prep file: ${file.name}`);
    if (!uploaded) {
      btn.disabled = false;
      btn.textContent = "Upload & Publish PDF";
      return;
    }

    await fetchLiveContent();
    const newPdf = {
      id: "pdf-" + Date.now(),
      title: document.getElementById("p-title").value.trim(),
      category: document.getElementById("p-category").value,
      description: document.getElementById("p-desc").value.trim(),
      fileUrl: repoPath,
      uploadedAt: new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" })
    };
    liveContent.pdfs.unshift(newPdf);

    const ok = await saveContentToGitHub(`Publish prep PDF: ${newPdf.title}`);
    btn.disabled = false;
    btn.textContent = "Upload & Publish PDF";

    if (ok) {
      e.target.reset();
      renderAdminLists();
      showStatus(`Uploaded & published "${newPdf.title}"! Guests can now view and download it.`, "success");
    }
  });

  // Add Video Form
  document.getElementById("add-video-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const btn = document.getElementById("publish-video-btn");
    btn.disabled = true;
    btn.textContent = "Publishing...";

    await fetchLiveContent();
    const newVid = {
      id: "vid-" + Date.now(),
      channel: document.getElementById("v-channel").value,
      platform: document.getElementById("v-platform").value,
      title: document.getElementById("v-title").value.trim(),
      url: document.getElementById("v-url").value.trim(),
      description: document.getElementById("v-desc").value.trim()
    };
    liveContent.videos.unshift(newVid);
    const ok = await saveContentToGitHub(`Add video: ${newVid.title}`);
    btn.disabled = false;
    btn.textContent = "Publish Video Link";

    if (ok) {
      e.target.reset();
      renderAdminLists();
      showStatus(`Published "${newVid.title}" to ${newVid.channel}!`, "success");
    }
  });

  // Save GitHub Token
  document.getElementById("token-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const token = document.getElementById("gh-token").value.trim();
    const test = await fetch(`https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}`, {
      headers: { Authorization: `Bearer ${token}`, Accept: "application/vnd.github+json" }
    });
    if (!test.ok) {
      showStatus("That token could not access pglushivu15.github.io. Double-check Contents (Read & Write) permission.", "error");
      return;
    }
    localStorage.setItem(TOKEN_KEY, token);
    document.getElementById("gh-token").value = "";
    updateTokenBanner();
    await fetchLiveContent();
    renderAdminLists();
    showStatus("Connected to GitHub! You can now publish jobs and upload PDFs live.", "success");
  });

  document.getElementById("clear-token-btn").addEventListener("click", () => {
    localStorage.removeItem(TOKEN_KEY);
    updateTokenBanner();
    showStatus("Saved token removed from this browser.", "info");
  });

  // Auto-enter if already signed in this session
  if (sessionStorage.getItem(SESSION_KEY) === "1") {
    enterDashboard();
  }
})();
