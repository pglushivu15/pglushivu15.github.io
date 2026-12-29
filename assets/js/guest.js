/* ============================================================================
   GUEST VIEW — PUBLIC READ-ONLY CLIENT
   Loads live jobs, downloadable PDFs, and channel videos from data/content.json.
   Zero admin routes or controls are exposed to guests.
   ============================================================================ */

(function () {
  let content = null;
  let activeCategory = "ALL";
  let searchQuery = "";
  let activePdfCategory = "ALL";

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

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
    el._t = setTimeout(() => el.classList.remove("show"), 2200);
  }

  function renderStats() {
    if (!content) return;
    const set = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    };
    set("stat-jobs", content.jobs.length);
    set("stat-pdfs", content.pdfs.length);
    set("stat-videos", content.videos.length);
    set("updated-label", `Updated ${content.brand.updatedAt || "Daily"}`);
  }

  function renderJobs() {
    const container = document.getElementById("jobs-list");
    if (!container || !content) return;

    const filtered = content.jobs.filter((job) => {
      if (activeCategory !== "ALL" && job.category !== activeCategory) return false;
      if (searchQuery) {
        const hay = `${job.title} ${job.company} ${job.location} ${job.batch} ${job.category}`.toLowerCase();
        if (!hay.includes(searchQuery.toLowerCase())) return false;
      }
      return true;
    });

    if (!filtered.length) {
      const emptyMsg = !content.jobs.length
        ? "Today's verified job links are being updated. Check back shortly or follow @your.job_destination on Instagram for instant alerts."
        : "No matching job openings found. Try clearing your search or selecting All.";
      container.innerHTML = `
        <div class="clean-card" style="text-align:center; padding:32px;">
          <p style="margin:0; color:var(--text-muted);">${emptyMsg}</p>
        </div>`;
      return;
    }

    container.innerHTML = filtered
      .map((job) => {
        const isToday = (job.postedDate || "").toLowerCase() === "today";
        return `
        <article class="job-card">
          <div class="job-info">
            <div class="pill-row" style="margin-bottom:8px;">
              ${isToday ? `<span class="pill pill-live"><span class="live-dot"></span>Posted Today</span>` : `<span class="pill">${escapeHtml(job.postedDate || "Active")}</span>`}
              <span class="pill pill-blue">${escapeHtml(job.category || "Tech")}</span>
            </div>
            <h3>${escapeHtml(job.title)}</h3>
            <div class="job-company">${escapeHtml(job.company)}</div>
            <div class="meta-row">
              ${job.location ? `<span class="meta-tag">${escapeHtml(job.location)}</span>` : ""}
              ${job.batch ? `<span class="meta-tag">Batch: ${escapeHtml(job.batch)}</span>` : ""}
              ${job.salary ? `<span class="meta-tag">${escapeHtml(job.salary)}</span>` : ""}
            </div>
          </div>
          <div class="job-cta">
            <button class="btn btn-secondary btn-sm" type="button" data-copy-url="${escapeHtml(job.applyUrl)}">Copy Link</button>
            <a class="btn btn-primary btn-sm" href="${escapeHtml(job.applyUrl)}" target="_blank" rel="noopener noreferrer">Apply Now ↗</a>
          </div>
        </article>`;
      })
      .join("");

    container.querySelectorAll("[data-copy-url]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const url = btn.dataset.copyUrl;
        if (navigator.clipboard) {
          navigator.clipboard.writeText(url).then(() => showToast("Application link copied"));
        }
      });
    });
  }

  function renderPdfs(targetId, limit) {
    const container = document.getElementById(targetId);
    if (!container || !content) return;

    let items = content.pdfs;
    if (activePdfCategory !== "ALL") {
      items = items.filter((p) => p.category === activePdfCategory);
    }
    if (limit) items = items.slice(0, limit);

    if (!items.length) {
      container.innerHTML = `<div class="clean-card"><p>No preparation materials in this category yet.</p></div>`;
      return;
    }

    container.innerHTML = items
      .map((pdf) => {
        const isDirectPdf = (pdf.fileUrl || "").toLowerCase().endsWith(".pdf");
        return `
        <article class="clean-card">
          <div>
            <div class="pill-row" style="margin-bottom:10px;">
              <span class="pill pill-blue">${escapeHtml(pdf.category || "Prep Guide")}</span>
              <span class="pill">${isDirectPdf ? "PDF File" : "Study Guide"}</span>
            </div>
            <h3>${escapeHtml(pdf.title)}</h3>
            <p>${escapeHtml(pdf.description || "")}</p>
          </div>
          <div class="card-footer">
            <span>${escapeHtml(pdf.uploadedAt || "Available")}</span>
            <a class="btn btn-secondary btn-sm" href="${escapeHtml(pdf.fileUrl)}" ${isDirectPdf ? "download" : ""} target="_blank" rel="noopener noreferrer">
              ${isDirectPdf ? "Download PDF ↓" : "View / Download ↗"}
            </a>
          </div>
        </article>`;
      })
      .join("");
  }

  function renderVideos(targetId, channelFilter) {
    const container = document.getElementById(targetId);
    if (!container || !content) return;

    const items = channelFilter
      ? content.videos.filter((v) => v.channel === channelFilter)
      : content.videos;

    container.innerHTML = items
      .map((vid) => {
        const isExplainer = vid.channel === "Better Explainer";
        return `
        <article class="clean-card">
          <div>
            <div class="pill-row" style="margin-bottom:10px;">
              <span class="pill ${isExplainer ? "pill-indigo" : "pill-blue"}">${escapeHtml(vid.channel)}</span>
              <span class="pill">${escapeHtml(vid.platform)}</span>
            </div>
            <h3>${escapeHtml(vid.title)}</h3>
            <p>${escapeHtml(vid.description || "")}</p>
          </div>
          <div class="card-footer">
            <span>Watch on ${escapeHtml(vid.platform)}</span>
            <a class="btn ${isExplainer ? "btn-indigo" : "btn-primary"} btn-sm" href="${escapeHtml(vid.url)}" target="_blank" rel="noopener noreferrer">Watch ↗</a>
          </div>
        </article>`;
      })
      .join("");
  }

  function bindFilters() {
    const searchEl = document.getElementById("job-search");
    if (searchEl) {
      searchEl.addEventListener("input", (e) => {
        searchQuery = e.target.value.trim();
        renderJobs();
      });
    }

    document.querySelectorAll("[data-job-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-job-cat]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        activeCategory = btn.dataset.jobCat;
        renderJobs();
      });
    });

    document.querySelectorAll("[data-pdf-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-pdf-cat]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        activePdfCategory = btn.dataset.pdfCat;
        renderPdfs("full-pdf-grid");
      });
    });
  }

  function hydrateSocialLinks() {
    if (!content || !content.brand || !content.brand.socials) return;
    const socials = content.brand.socials;
    document.querySelectorAll("[data-social]").forEach((el) => {
      const key = el.dataset.social;
      if (socials[key]) el.href = socials[key];
    });
  }

  async function init() {
    try {
      const res = await fetch(`data/content.json?v=${Date.now()}`, { cache: "no-store" });
      content = await res.json();
      hydrateSocialLinks();
      renderStats();
      renderJobs();
      renderPdfs("featured-pdf-grid", 3);
      renderPdfs("full-pdf-grid");
      renderVideos("ai-jobs-videos", "AI Jobs Station");
      renderVideos("explainer-preview-videos", "Better Explainer");
      renderVideos("explainer-all-videos", "Better Explainer");
      bindFilters();
    } catch (err) {
      const list = document.getElementById("jobs-list");
      if (list) {
        list.innerHTML = `<div class="clean-card"><p>Unable to load latest updates right now. Please refresh the page.</p></div>`;
      }
    }
  }

  init();
})();
