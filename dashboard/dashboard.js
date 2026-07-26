(function () {
  "use strict";

  var STORAGE_KEY = "ccc_resource_dashboard_v1";

  var DAY_MS = 24 * 60 * 60 * 1000;

  var state = loadState();

  function loadState() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) {
      console.warn("Could not read saved dashboard data, starting fresh.", e);
    }
    return { projects: [], models: [], capacity: { name: "", weeklyHours: 0 }, nextId: 1 };
  }

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  function nextId() {
    var id = state.nextId || 1;
    state.nextId = id + 1;
    return "id" + id;
  }

  function todayISO() {
    return new Date().toISOString().slice(0, 10);
  }

  function parseDate(iso) {
    if (!iso) return null;
    var d = new Date(iso + "T00:00:00");
    return isNaN(d.getTime()) ? null : d;
  }

  // ---------- Refresh date math ----------

  function computeNextRefresh(model) {
    var last = parseDate(model.lastRefresh) || new Date();
    var next = new Date(last.getTime());
    switch (model.cadence) {
      case "daily":
        next.setDate(next.getDate() + 1);
        break;
      case "weekly":
        next.setDate(next.getDate() + 7);
        break;
      case "monthly":
        next.setMonth(next.getMonth() + 1);
        break;
      case "custom":
        next.setDate(next.getDate() + (parseInt(model.customDays, 10) || 30));
        break;
      default:
        next.setDate(next.getDate() + 7);
    }
    return next;
  }

  function daysUntil(date) {
    if (!date) return null;
    var now = new Date();
    now.setHours(0, 0, 0, 0);
    return Math.ceil((date.getTime() - now.getTime()) / DAY_MS);
  }

  // ---------- Rendering: Models ----------

  function renderModels() {
    var tbody = document.getElementById("models-tbody");
    tbody.innerHTML = "";
    if (state.models.length === 0) {
      tbody.innerHTML = '<tr><td colspan="9" class="empty-state">No models yet. Add one below (e.g. your Claude or other AI plan) to start tracking token budgets.</td></tr>';
      return;
    }
    state.models
      .slice()
      .sort(function (a, b) { return a.rank - b.rank; })
      .forEach(function (m) {
        var remaining = Math.max(0, (m.tokenLimit || 0) - (m.tokensUsed || 0));
        var pct = m.tokenLimit ? remaining / m.tokenLimit : 0;
        var barClass = pct < 0.15 ? "bad" : pct < 0.4 ? "warn" : "";
        var next = computeNextRefresh(m);
        var tr = document.createElement("tr");
        tr.innerHTML =
          '<td data-label="Model"><strong>' + escapeHtml(m.name) + "</strong></td>" +
          '<td data-label="Rank">' + m.rank + "</td>" +
          '<td data-label="Limit">' + formatTokens(m.tokenLimit) + "</td>" +
          '<td data-label="Used">' + formatTokens(m.tokensUsed) + "</td>" +
          '<td data-label="Remaining">' + formatTokens(remaining) +
            '<div class="remaining-bar ' + barClass + '"><span style="width:' + Math.round(pct * 100) + '%"></span></div></td>' +
          '<td data-label="Cadence">' + cadenceLabel(m) + "</td>" +
          '<td data-label="Last refresh">' + (m.lastRefresh || "&mdash;") + "</td>" +
          '<td data-label="Next refresh">' + next.toISOString().slice(0, 10) + "</td>" +
          '<td data-label="Actions"><button type="button" class="small secondary" data-action="refresh-model" data-id="' + m.id + '">Mark refreshed</button> ' +
            '<button type="button" class="small danger" data-action="delete-model" data-id="' + m.id + '">Delete</button></td>';
        tbody.appendChild(tr);
      });
  }

  function cadenceLabel(m) {
    if (m.cadence === "custom") return "Every " + (m.customDays || "?") + " days";
    return m.cadence.charAt(0).toUpperCase() + m.cadence.slice(1);
  }

  function formatTokens(n) {
    n = n || 0;
    if (n >= 1e6) return (n / 1e6).toFixed(2) + "M";
    if (n >= 1e3) return (n / 1e3).toFixed(1) + "K";
    return String(n);
  }

  // ---------- Rendering: Projects ----------

  function renderProjects() {
    var tbody = document.getElementById("projects-tbody");
    tbody.innerHTML = "";
    if (state.projects.length === 0) {
      tbody.innerHTML = '<tr><td colspan="9" class="empty-state">No projects yet. Add your open work below.</td></tr>';
      return;
    }
    state.projects.forEach(function (p) {
      var tr = document.createElement("tr");
      tr.innerHTML =
        '<td data-label="Project"><strong>' + escapeHtml(p.name) + "</strong></td>" +
        '<td data-label="Status"><span class="pill status-' + p.status.toLowerCase() + '">' + p.status + "</span></td>" +
        '<td data-label="Priority"><span class="pill priority-' + p.priority.toLowerCase() + '">' + p.priority + "</span></td>" +
        '<td data-label="Complexity">' + p.complexity + "</td>" +
        '<td data-label="Due">' + (p.due || "&mdash;") + "</td>" +
        '<td data-label="Hours needed">' + (p.hoursNeeded || 0) + "</td>" +
        '<td data-label="Tokens needed">' + formatTokens(p.tokensNeeded) + "</td>" +
        '<td data-label="Next action">' + escapeHtml(p.nextAction || "") + "</td>" +
        '<td data-label="Actions"><button type="button" class="small danger" data-action="delete-project" data-id="' + p.id + '">Delete</button></td>';
      tbody.appendChild(tr);
    });
  }

  // ---------- Rendering: Capacity ----------

  function renderCapacity() {
    document.getElementById("cap-name").value = state.capacity.name || "";
    document.getElementById("cap-hours").value = state.capacity.weeklyHours || "";
  }

  // ---------- Allocation engine ----------

  var PRIORITY_WEIGHT = { High: 3, Medium: 2, Low: 1 };

  function urgencyMultiplier(due) {
    if (!due) return 1;
    var d = daysUntil(parseDate(due));
    if (d === null) return 1;
    if (d <= 0) return 3;
    if (d <= 3) return 2.5;
    if (d <= 7) return 2;
    if (d <= 14) return 1.5;
    if (d <= 30) return 1.2;
    return 1;
  }

  function projectScore(p) {
    return (PRIORITY_WEIGHT[p.priority] || 1) * urgencyMultiplier(p.due);
  }

  function renderAllocation() {
    var out = document.getElementById("allocation-output");
    out.innerHTML = "";

    var totalRemainingTokens = state.models.reduce(function (sum, m) {
      return sum + Math.max(0, (m.tokenLimit || 0) - (m.tokensUsed || 0));
    }, 0);

    var weeklyHours = parseFloat(state.capacity.weeklyHours) || 0;

    var summary = document.createElement("div");
    summary.className = "alloc-summary";
    summary.innerHTML =
      "<span>Weekly hours available: <strong>" + weeklyHours + "</strong></span>" +
      "<span>Total remaining tokens (all models): <strong>" + formatTokens(totalRemainingTokens) + "</strong></span>" +
      "<span>Active projects: <strong>" + state.projects.filter(function (p) { return p.status === "Active"; }).length + "</strong></span>";
    out.appendChild(summary);

    var active = state.projects
      .filter(function (p) { return p.status === "Active"; })
      .map(function (p) { return { p: p, score: projectScore(p) }; })
      .sort(function (a, b) { return b.score - a.score; });

    if (active.length === 0) {
      var empty = document.createElement("p");
      empty.className = "empty-state";
      empty.textContent = "No active projects to allocate. Add projects and mark them Active.";
      out.appendChild(empty);
      return;
    }

    var modelsByRank = state.models.slice().sort(function (a, b) { return a.rank - b.rank; });
    var remainingByModel = {};
    modelsByRank.forEach(function (m) {
      remainingByModel[m.id] = Math.max(0, (m.tokenLimit || 0) - (m.tokensUsed || 0));
    });

    var remainingHours = weeklyHours;

    active.forEach(function (entry) {
      var p = entry.p;
      var div = document.createElement("div");

      var hoursGiven = Math.min(p.hoursNeeded || 0, Math.max(0, remainingHours));
      remainingHours -= hoursGiven;
      var hoursShort = (p.hoursNeeded || 0) - hoursGiven;

      var modelChoice = pickModel(p, modelsByRank, remainingByModel);
      var tokensNeeded = p.tokensNeeded || 0;
      var tokenStatus = "ok";
      var tokenNote;
      if (!modelChoice) {
        tokenStatus = "short";
        tokenNote = "No model has enough remaining token budget for this project&#39;s estimate.";
      } else {
        remainingByModel[modelChoice.id] -= tokensNeeded;
        tokenNote = "Suggested model: <strong>" + escapeHtml(modelChoice.name) + "</strong> (rank " + modelChoice.rank + ") &mdash; chosen for " + modelReasoning(p) + ".";
      }

      var cls = hoursShort > 0 || tokenStatus === "short" ? (hoursGiven === 0 && (p.hoursNeeded || 0) > 0 ? "deferred" : "short") : "ok";
      if (hoursShort <= 0 && tokenStatus === "ok") cls = "ok";

      div.className = "alloc-item " + cls;
      div.innerHTML =
        "<h3>" + escapeHtml(p.name) + " <span style=\"font-weight:400;font-size:0.8rem;color:#5a6b7a\">(score " + entry.score.toFixed(1) + ")</span></h3>" +
        '<p class="meta">Priority: ' + p.priority + " &middot; Complexity: " + p.complexity + (p.due ? " &middot; Due: " + p.due : "") + "</p>" +
        '<p class="meta">Hours this week: <strong>' + hoursGiven + "</strong> of " + (p.hoursNeeded || 0) + " needed" +
          (hoursShort > 0 ? ' &mdash; <span style="color:#b8860b">' + hoursShort + " hr short, defer or extend timeline</span>" : "") + "</p>" +
        '<p class="meta">' + tokenNote + "</p>" +
        (p.nextAction ? '<p class="meta">Next action: ' + escapeHtml(p.nextAction) + "</p>" : "");
      out.appendChild(div);
    });

    var excluded = state.projects.filter(function (p) { return p.status !== "Active"; });
    if (excluded.length) {
      var note = document.createElement("p");
      note.className = "empty-state";
      note.textContent = "Excluded from allocation (not Active): " + excluded.map(function (p) { return p.name + " (" + p.status + ")"; }).join(", ");
      out.appendChild(note);
    }
  }

  function pickModel(p, modelsByRank, remainingByModel) {
    var needed = p.tokensNeeded || 0;
    var candidates = modelsByRank.filter(function (m) { return remainingByModel[m.id] >= needed; });
    if (candidates.length === 0) return null;
    if (p.complexity === "High") {
      // most capable model (lowest rank number) that can afford it
      return candidates[0];
    }
    if (p.complexity === "Low") {
      // cheapest/least-scarce capable model, to conserve premium budget for others
      return candidates[candidates.length - 1];
    }
    // Medium: middle of the road
    return candidates[Math.floor((candidates.length - 1) / 2)];
  }

  function modelReasoning(p) {
    if (p.complexity === "High") return "highest available capability";
    if (p.complexity === "Low") return "conserving higher-capability token budget";
    return "balanced fit for medium complexity";
  }

  // ---------- Escaping ----------

  function escapeHtml(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  // ---------- Master render ----------

  function renderAll() {
    renderCapacity();
    renderModels();
    renderProjects();
    renderAllocation();
  }

  // ---------- Event wiring ----------

  document.getElementById("capacity-form").addEventListener("submit", function (e) {
    e.preventDefault();
    state.capacity.name = document.getElementById("cap-name").value.trim();
    state.capacity.weeklyHours = parseFloat(document.getElementById("cap-hours").value) || 0;
    saveState();
    renderAllocation();
  });

  document.getElementById("model-form").addEventListener("submit", function (e) {
    e.preventDefault();
    var name = document.getElementById("m-name").value.trim();
    if (!name) return;
    var model = {
      id: nextId(),
      name: name,
      rank: parseInt(document.getElementById("m-rank").value, 10) || 99,
      tokenLimit: parseInt(document.getElementById("m-limit").value, 10) || 0,
      tokensUsed: parseInt(document.getElementById("m-used").value, 10) || 0,
      cadence: document.getElementById("m-cadence").value,
      customDays: parseInt(document.getElementById("m-custom-days").value, 10) || null,
      lastRefresh: document.getElementById("m-last-refresh").value || todayISO()
    };
    state.models.push(model);
    saveState();
    e.target.reset();
    document.getElementById("m-used").value = 0;
    renderModels();
    renderAllocation();
  });

  document.getElementById("project-form").addEventListener("submit", function (e) {
    e.preventDefault();
    var name = document.getElementById("p-name").value.trim();
    if (!name) return;
    var project = {
      id: nextId(),
      name: name,
      status: document.getElementById("p-status").value,
      priority: document.getElementById("p-priority").value,
      complexity: document.getElementById("p-complexity").value,
      due: document.getElementById("p-due").value || null,
      hoursNeeded: parseFloat(document.getElementById("p-hours").value) || 0,
      tokensNeeded: parseInt(document.getElementById("p-tokens").value, 10) || 0,
      nextAction: document.getElementById("p-next-action").value.trim()
    };
    state.projects.push(project);
    saveState();
    e.target.reset();
    document.getElementById("p-status").value = "Active";
    document.getElementById("p-priority").value = "Medium";
    document.getElementById("p-complexity").value = "Medium";
    renderProjects();
    renderAllocation();
  });

  document.addEventListener("click", function (e) {
    var btn = e.target.closest("button[data-action]");
    if (!btn) return;
    var id = btn.getAttribute("data-id");
    var action = btn.getAttribute("data-action");

    if (action === "delete-model") {
      state.models = state.models.filter(function (m) { return m.id !== id; });
      saveState();
      renderModels();
      renderAllocation();
    } else if (action === "delete-project") {
      state.projects = state.projects.filter(function (p) { return p.id !== id; });
      saveState();
      renderProjects();
      renderAllocation();
    } else if (action === "refresh-model") {
      var m = state.models.find(function (m) { return m.id === id; });
      if (m) {
        m.tokensUsed = 0;
        m.lastRefresh = todayISO();
        saveState();
        renderModels();
        renderAllocation();
      }
    }
  });

  document.getElementById("export-btn").addEventListener("click", function () {
    var blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = "resource-dashboard-" + todayISO() + ".json";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  });

  document.getElementById("import-input").addEventListener("change", function (e) {
    var file = e.target.files[0];
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function () {
      try {
        var data = JSON.parse(reader.result);
        if (!data || typeof data !== "object") throw new Error("Invalid file");
        state = {
          projects: Array.isArray(data.projects) ? data.projects : [],
          models: Array.isArray(data.models) ? data.models : [],
          capacity: data.capacity || { name: "", weeklyHours: 0 },
          nextId: data.nextId || 1
        };
        saveState();
        renderAll();
      } catch (err) {
        alert("Could not import that file: " + err.message);
      }
      e.target.value = "";
    };
    reader.readAsText(file);
  });

  document.getElementById("clear-btn").addEventListener("click", function () {
    if (!confirm("This will delete all projects, models, and capacity data stored in this browser. Continue?")) return;
    state = { projects: [], models: [], capacity: { name: "", weeklyHours: 0 }, nextId: 1 };
    saveState();
    renderAll();
  });

  document.getElementById("load-example-btn").addEventListener("click", function () {
    if (state.projects.length || state.models.length) {
      if (!confirm("This adds example projects and models alongside any existing data. Continue?")) return;
    }
    var today = todayISO();
    state.models.push(
      { id: nextId(), name: "Claude Opus 5", rank: 1, tokenLimit: 5000000, tokensUsed: 1200000, cadence: "weekly", customDays: null, lastRefresh: today },
      { id: nextId(), name: "Claude Sonnet 5", rank: 2, tokenLimit: 20000000, tokensUsed: 4000000, cadence: "weekly", customDays: null, lastRefresh: today },
      { id: nextId(), name: "Claude Haiku 4.5", rank: 3, tokenLimit: 50000000, tokensUsed: 3000000, cadence: "daily", customDays: null, lastRefresh: today }
    );
    var soon = new Date(Date.now() + 5 * DAY_MS).toISOString().slice(0, 10);
    var later = new Date(Date.now() + 21 * DAY_MS).toISOString().slice(0, 10);
    state.projects.push(
      { id: nextId(), name: "Client website redesign", status: "Active", priority: "High", complexity: "High", due: soon, hoursNeeded: 8, tokensNeeded: 800000, nextAction: "Draft new homepage layout" },
      { id: nextId(), name: "Internal ops automation", status: "Active", priority: "Medium", complexity: "Medium", due: later, hoursNeeded: 5, tokensNeeded: 300000, nextAction: "Wire up weekly report script" },
      { id: nextId(), name: "Blog post backlog", status: "Active", priority: "Low", complexity: "Low", due: null, hoursNeeded: 3, tokensNeeded: 100000, nextAction: "Outline next 3 posts" }
    );
    if (!state.capacity.weeklyHours) state.capacity = { name: "Elwood", weeklyHours: 15 };
    saveState();
    renderAll();
  });

  renderAll();
})();
