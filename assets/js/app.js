/* ============================================================================
   AI JOBS STATION × BETTER EXPLAINER — INTERACTIVE ENGINE
   ============================================================================ */

(function () {
  const DATA = window.SITE_DATA;
  if (!DATA) return;

  const SAVED_KEY = "ai_jobs_station_saved_v1";
  const CHECKLIST_KEY = "ai_jobs_station_prep_checks_v1";

  let savedIds = new Set(JSON.parse(localStorage.getItem(SAVED_KEY) || "[]"));
  let activeCategory = "ALL";
  let activeDateFilter = "ALL";
  let searchQuery = "";
  let showOnlySaved = false;

  // --- Utilities ---
  function showToast(msg) {
    let el = document.getElementById("toast");
    if (!el) {
      el = document.createElement("div");
      el.id = "toast";
      el.className = "toast";
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.remove("show"), 2400);
  }

  function updateSavedCount() {
    document.querySelectorAll("[data-saved-count]").forEach((el) => {
      el.textContent = savedIds.size;
    });
  }

  function toggleSaveJob(id) {
    if (savedIds.has(id)) {
      savedIds.delete(id);
      showToast("Removed from your Apply List");
    } else {
      savedIds.add(id);
      showToast("Saved to your Apply List ✓");
    }
    localStorage.setItem(SAVED_KEY, JSON.stringify([...savedIds]));
    updateSavedCount();
    renderJobs();
  }

  function copyLink(url, label) {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(url).then(() => showToast(`Copied ${label} link ✓`));
    } else {
      showToast(`Link: ${url}`);
    }
  }

  // --- Render Hero Telemetry ---
  function hydrateTelemetry() {
    const set = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    };
    const todayCount = DATA.jobs.filter((j) => j.postedDate === "Today").length;
    set("stat-total-jobs", DATA.jobs.length);
    set("stat-today-jobs", todayCount);
    set("stat-total-docs", DATA.resources.length);
    set("stat-total-videos", DATA.videos.length);
    set("last-updated-stamp", DATA.brand.lastUpdated);
  }

  // --- Render Job Departure Board ---
  function renderJobs() {
    const board = document.getElementById("jobs-board");
    if (!board) return;

    const filtered = DATA.jobs.filter((job) => {
      if (showOnlySaved && !savedIds.has(job.id)) return false;
      if (activeCategory !== "ALL" && job.category !== activeCategory) return false;
      if (activeDateFilter === "TODAY" && job.postedDate !== "Today") return false;
      if (searchQuery) {
        const hay = `${job.title} ${job.company} ${job.location} ${job.batch} ${job.tags.join(" ")} ${job.reelRef}`.toLowerCase();
        if (!hay.includes(searchQuery.toLowerCase())) return false;
      }
      return true;
    });

    if (filtered.length === 0) {
      board.innerHTML = `
        <div class="dispatch-row" style="grid-template-columns: 1fr; text-align:center; padding: 36px;">
          <div>
            <strong style="font-family:var(--font-mono);">NO MATCHING DISPATCHES FOUND</strong>
            <p style="margin:8px 0 0; color:var(--muted);">Try clearing your filters or searching another role, batch, or city.</p>
          </div>
        </div>`;
      return;
    }

    board.innerHTML = filtered
      .map((job) => {
        const isSaved = savedIds.has(job.id);
        const statusCls = job.status.startsWith("CLOSING") ? "CLOSING" : job.status;
        return `
        <article class="dispatch-row">
          <div class="dispatch-code">
            <span class="code-id">${job.id}</span>
            <span class="status-badge status-${statusCls}">${job.status}</span>
            <span style="font-family:var(--font-mono);font-size:11px;color:var(--muted);">${job.postedDate}</span>
          </div>
          <div class="job-main">
            <h3>${job.title}</h3>
            <div class="job-company">${job.company} &nbsp;•&nbsp; <span style="color:var(--signal);">${job.reelRef}</span></div>
            <div class="tag-row">
              ${job.tags.map((t) => `<span class="tag">${t}</span>`).join("")}
            </div>
          </div>
          <div class="job-meta">
            <div><strong>CTC:</strong> ${job.ctc}</div>
            <div><strong>BATCH:</strong> ${job.batch}</div>
            <div><strong>LOC:</strong> ${job.location}</div>
          </div>
          <div class="job-actions">
            <a class="btn btn-primary btn-sm" href="${job.applyUrl}" target="_blank" rel="noopener">Apply Direct ↗</a>
            <div class="action-subrow">
              <button class="icon-btn ${isSaved ? "saved" : ""}" data-save="${job.id}">${isSaved ? "★ Saved" : "☆ Save"}</button>
              <button class="icon-btn" data-tip="${job.id}">Prep Tip</button>
              <button class="icon-btn" data-copy="${job.applyUrl}" data-label="${job.company}">Copy</button>
            </div>
          </div>
        </article>`;
      })
      .join("");

    board.querySelectorAll("[data-save]").forEach((btn) =>
      btn.addEventListener("click", () => toggleSaveJob(btn.dataset.save))
    );
    board.querySelectorAll("[data-copy]").forEach((btn) =>
      btn.addEventListener("click", () => copyLink(btn.dataset.copy, btn.dataset.label))
    );
    board.querySelectorAll("[data-tip]").forEach((btn) =>
      btn.addEventListener("click", () => openPrepTipModal(btn.dataset.tip))
    );
  }

  function openPrepTipModal(jobId) {
    const job = DATA.jobs.find((j) => j.id === jobId);
    const modal = document.getElementById("prep-tip-modal");
    if (!job || !modal) return;
    document.getElementById("tip-modal-title").textContent = `${job.company} — ${job.title}`;
    document.getElementById("tip-modal-body").innerHTML = `
      <p style="font-family:var(--font-mono);font-size:12px;margin:0 0 12px;color:var(--signal);">${job.id} • ${job.reelRef} • Batch ${job.batch}</p>
      <div style="background:var(--paper);border:1.5px solid var(--ink);padding:14px;margin-bottom:16px;">
        <strong style="display:block;font-family:var(--font-mono);font-size:11px;margin-bottom:6px;">STATION INTERVIEW BRIEFING</strong>
        <p style="margin:0;">${job.prepTip}</p>
      </div>
      <div style="display:flex;gap:10px;flex-wrap:wrap;">
        <a class="btn btn-primary btn-sm" href="${job.applyUrl}" target="_blank" rel="noopener">Open Official Apply Page ↗</a>
        <a class="btn btn-light btn-sm" href="prep.html">Open Full Prep Vault →</a>
      </div>
    `;
    modal.classList.add("open");
  }

  // --- Render Prep Vault Cards ---
  function renderResources(containerId, limit, categoryFilter = "ALL") {
    const el = document.getElementById(containerId);
    if (!el) return;
    let items = DATA.resources;
    if (categoryFilter !== "ALL") {
      items = items.filter((r) => r.category === categoryFilter);
    }
    if (limit) items = items.slice(0, limit);

    el.innerHTML = items
      .map(
        (doc) => `
      <article class="dossier-card">
        <div>
          <div class="dossier-top" style="margin-bottom:10px;">
            <span class="doc-format">${doc.format}</span>
            <span>${doc.id} • ${doc.pages}</span>
          </div>
          <h3>${doc.title}</h3>
          <p style="margin-top:8px;">${doc.description}</p>
        </div>
        <div class="dossier-foot">
          <span style="font-family:var(--font-mono);font-size:11px;color:var(--muted);">${doc.category} • ${doc.level}</span>
          <a class="btn btn-dark btn-sm" href="${doc.fileUrl}">Open / PDF ↗</a>
        </div>
      </article>`
      )
      .join("");
  }

  // --- Render Video Feeds ---
  function renderVideos(containerId, channelFilter, isLight = false) {
    const el = document.getElementById(containerId);
    if (!el) return;
    const items = channelFilter === "ALL"
      ? DATA.videos
      : DATA.videos.filter((v) => v.channel === channelFilter);

    el.innerHTML = items
      .map(
        (v) => `
      <article class="video-card ${isLight ? "light-card" : ""}">
        <div>
          <div class="video-meta" style="margin-bottom:10px;">
            <span class="chip ${v.channel === "Better Explainer" ? "chip-cobalt" : "chip-signal"}" style="border-color:${isLight ? "var(--ink)" : "#9ABDFF"};">${v.tag}</span>
            <span>${v.platform} • ${v.duration}</span>
          </div>
          <h3>${v.title}</h3>
          <p style="margin-top:8px;">${v.summary}</p>
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center;padding-top:10px;border-top:1px dashed ${isLight ? "rgba(18,18,16,0.2)" : "rgba(154,189,255,0.28)"};">
          <span style="font-family:var(--font-mono);font-size:11px;">${v.channel}</span>
          <a class="btn ${v.channel === "Better Explainer" ? "btn-cobalt" : "btn-primary"} btn-sm" href="${v.watchUrl}" target="_blank" rel="noopener">Watch ↗</a>
        </div>
      </article>`
      )
      .join("");
  }

  // --- Wire Controls ---
  function bindBoardControls() {
    const searchEl = document.getElementById("job-search");
    if (searchEl) {
      searchEl.addEventListener("input", (e) => {
        searchQuery = e.target.value.trim();
        renderJobs();
      });
    }

    document.querySelectorAll("[data-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-cat]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        activeCategory = btn.dataset.cat;
        showOnlySaved = false;
        renderJobs();
      });
    });

    document.querySelectorAll("[data-date]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-date]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        activeDateFilter = btn.dataset.date;
        renderJobs();
      });
    });

    const savedToggle = document.getElementById("toggle-saved-btn");
    if (savedToggle) {
      savedToggle.addEventListener("click", () => {
        showOnlySaved = !showOnlySaved;
        savedToggle.style.background = showOnlySaved ? "var(--signal)" : "var(--lime)";
        savedToggle.style.color = showOnlySaved ? "#fff" : "var(--ink)";
        renderJobs();
        const board = document.getElementById("jobs-board");
        if (board) board.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }

    // Prep Vault page filters
    document.querySelectorAll("[data-doc-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-doc-cat]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        renderResources("full-prep-grid", null, btn.dataset.docCat);
      });
    });

    // Modals close
    document.querySelectorAll("[data-close-modal]").forEach((btn) => {
      btn.addEventListener("click", () => {
        btn.closest(".modal-backdrop").classList.remove("open");
      });
    });

    document.querySelectorAll(".modal-backdrop").forEach((bg) => {
      bg.addEventListener("click", (e) => {
        if (e.target === bg) bg.classList.remove("open");
      });
    });

    // Creator Quick-Add Helper
    const creatorTrigger = document.getElementById("open-creator-modal");
    const creatorModal = document.getElementById("creator-modal");
    const genBtn = document.getElementById("generate-job-snippet");
    if (creatorTrigger && creatorModal) {
      creatorTrigger.addEventListener("click", () => creatorModal.classList.add("open"));
    }
    if (genBtn) {
      genBtn.addEventListener("click", () => {
        const obj = {
          id: "DEP-" + Math.floor(108 + Math.random() * 890),
          title: document.getElementById("cj-title").value || "Role Title",
          company: document.getElementById("cj-company").value || "Company Name",
          location: document.getElementById("cj-loc").value || "Remote / India",
          batch: document.getElementById("cj-batch").value || "2025 / 2026",
          ctc: document.getElementById("cj-ctc").value || "Competitive",
          category: document.getElementById("cj-cat").value || "AI & ML",
          status: "HOT",
          postedDate: "Today",
          reelRef: document.getElementById("cj-reel").value || "Today's Reel",
          tags: (document.getElementById("cj-tags").value || "AI, Python").split(",").map((s) => s.trim()),
          applyUrl: document.getElementById("cj-url").value || "https://",
          prepTip: document.getElementById("cj-tip").value || "Tailor resume keywords to the JD."
        };
        const out = document.getElementById("snippet-output");
        out.textContent = JSON.stringify(obj, null, 2) + ",";
        copyLink(out.textContent, "Daily Job JSON");
      });
    }

    // Prep Checklist persistence (on prep.html)
    const checks = document.querySelectorAll("[data-prep-check]");
    if (checks.length) {
      const savedChecks = new Set(JSON.parse(localStorage.getItem(CHECKLIST_KEY) || "[]"));
      checks.forEach((cb) => {
        if (savedChecks.has(cb.dataset.prepCheck)) cb.checked = true;
        cb.addEventListener("change", () => {
          if (cb.checked) savedChecks.add(cb.dataset.prepCheck);
          else savedChecks.delete(cb.dataset.prepCheck);
          localStorage.setItem(CHECKLIST_KEY, JSON.stringify([...savedChecks]));
        });
      });
    }
  }

  // --- Init ---
  hydrateTelemetry();
  updateSavedCount();
  renderJobs();
  renderResources("featured-prep-grid", 3);
  renderResources("full-prep-grid", null, "ALL");
  renderVideos("ai-jobs-videos", "AI Jobs Station", true);
  renderVideos("explainer-videos", "Better Explainer", false);
  renderVideos("explainer-page-videos", "Better Explainer", false);
  bindBoardControls();
})();
