/* ==========================================================
   Ravi Mananga portfolio – JavaScript features
   1. Project cards built from data, with filter buttons
      (plus skill badges that filter projects, and an empty state)
   2. Module grades explorer by year, with a search box
   3. Contact form checks, character counter and email draft
   4. Copy contact details to the clipboard
   5. Back-to-top button, reading progress bar and footer year
   6. Search the menu sections and the titles on the page
   ========================================================== */

/* ---------- Feature 1: projects (dynamic content + filter) ---------- */
const projects = [
  {
    title: "Final Year Project: Secure Workload Identity, Secrets & Key Management",
    when: "Year 4, in progress",
    category: "cloud",
    featured: true,
    summary: "How should a college running Kubernetes across on-prem Ubuntu servers and the cloud manage passwords, API keys and identities?",
    details: "I'm comparing cloud-native, self-hosted and hybrid approaches against real risk scenarios, such as a compromised workload or a departing admin. Each option is measured on time to revoke access, blast radius, audit coverage, cost and admin effort, to recommend what a small IT team can realistically sustain.",
    tags: ["Kubernetes", "Ubuntu", "Secrets management", "Cloud"],
    skills: ["kubernetes", "linux", "secrets"]
  },
  {
    title: "Transforming Healthcare Innovation Challenge",
    when: "2025, team challenge",
    category: "cloud",
    summary: "Designed and pitched a hospital dashboard app addressing a real-world healthcare challenge.",
    details: "Working in a team under the event's time limit, we built the concept and demonstrated working functionality on AWS. I learned several AWS services on the fly to get the demo running.",
    tags: ["AWS", "Teamwork", "Pitching"],
    skills: ["aws"]
  },
  {
    title: "Luggage Tracker",
    when: "Year 2, team project",
    category: "web",
    summary: "A luggage-tracking platform where users track their bags and receive notifications.",
    details: "Built with Bash, Supabase, HTML/Bootstrap, Git and Azure, including relational data modelling with foreign keys across several product categories. When merge conflicts kept overwriting work, I introduced a feature-branch Git workflow with review before merging and wrote a walkthrough for the team. Conflicts dropped noticeably and we submitted on time.",
    tags: ["Bootstrap", "Supabase", "Bash", "Git", "Azure"],
    skills: ["web", "supabase", "bash", "git", "azure"]
  },
  {
    title: "Network Design Coursework",
    when: "Years 2 and 3",
    category: "networking",
    summary: "Designed and tested network topologies in Cisco Packet Tracer.",
    details: "Across Network Fundamentals, Routing & Switching Essentials and Advanced Routing & Switching, I configured VLANs, NAT, ACLs and routing, then tested each topology to confirm traffic flowed as designed.",
    tags: ["Cisco", "Packet Tracer", "VLANs", "ACLs"],
    skills: ["cisco"]
  },
  {
    title: "User Personas and Storyboards",
    when: "On-campus internship, 2026",
    category: "ux",
    summary: "Researched user pain points and turned them into personas and storyboards in Figma.",
    details: "The personas and storyboards were used to understand what end users struggle with and to shape better digital tools for them.",
    tags: ["Figma", "UX research"],
    skills: ["figma"]
  }
];

const projectGrid = document.getElementById("projectGrid");
const projectCount = document.getElementById("projectCount");

// filter = a category ("all", "cloud"...) or a skill key; skillLabel is set when a skill badge was used
function showProjects(filter, skillLabel) {
  const list = skillLabel
    ? projects.filter(p => p.skills.includes(filter))
    : projects.filter(p => filter === "all" || p.category === filter);

  // Empty state: never leave the user at a dead end
  if (list.length === 0) {
    projectGrid.innerHTML = `
      <div class="col-12">
        <div class="empty-state">
          <p class="mb-2">No projects in this area yet.</p>
          <button type="button" class="btn btn-sm btn-primary" id="showAllBtn">Show all projects</button>
        </div>
      </div>`;
    projectCount.textContent = "No projects match this filter.";
    document.getElementById("showAllBtn").addEventListener("click", resetProjects);
    return;
  }

  // Build one card per project. The featured project gets a wide card with its details showing.
  projectGrid.innerHTML = list.map((p, i) => p.featured ? `
    <div class="col-12">
      <article class="card project-card project-featured" id="project-${projects.indexOf(p)}" tabindex="-1">
        <div class="card-body">
          <div class="row g-4 align-items-start">
            <div class="col-12 col-lg-8">
              <p class="project-when mb-1">${p.when}</p>
              <h3 class="h4 card-title">${p.title}</h3>
              <p class="card-text">${p.summary}</p>
              <p class="card-text mb-0">${p.details}</p>
            </div>
            <div class="col-12 col-lg-4">
              <h4 class="h6">Built with</h4>
              <div>${p.tags.map(t => `<span class="badge tag">${t}</span>`).join("")}</div>
            </div>
          </div>
        </div>
      </article>
    </div>` : `
    <div class="col-12 col-md-6">
      <article class="card project-card h-100" id="project-${projects.indexOf(p)}" tabindex="-1">
        <div class="card-body d-flex flex-column">
          <p class="project-when mb-1">${p.when}</p>
          <h3 class="h5 card-title">${p.title}</h3>
          <p class="card-text">${p.summary}</p>
          <div id="details-${i}" class="collapse"><p class="card-text">${p.details}</p></div>
          <div class="mt-auto">
            <div class="mb-3">${p.tags.map(t => `<span class="badge tag">${t}</span>`).join("")}</div>
            <button class="btn btn-sm btn-outline-primary" type="button" data-bs-toggle="collapse"
                    data-bs-target="#details-${i}" aria-expanded="false"
                    aria-controls="details-${i}">Show details</button>
          </div>
        </div>
      </article>
    </div>`).join("");

  // Tell the user (and screen readers) what is showing
  if (skillLabel) {
    projectCount.innerHTML = `Showing ${list.length} of ${projects.length} projects using <strong>${skillLabel}</strong>.
      <button type="button" class="btn btn-link btn-sm p-0 align-baseline" id="clearSkill">Show all projects</button>`;
    document.getElementById("clearSkill").addEventListener("click", resetProjects);
  } else {
    projectCount.textContent = `Showing ${list.length} of ${projects.length} projects`;
  }

  // Swap the button text when details open or close
  projectGrid.querySelectorAll(".collapse").forEach(panel => {
    const btn = projectGrid.querySelector(`[data-bs-target="#${panel.id}"]`);
    panel.addEventListener("shown.bs.collapse", () => btn.textContent = "Hide details");
    panel.addEventListener("hidden.bs.collapse", () => btn.textContent = "Show details");
  });
}

// Highlight one filter button (or none, when a skill is being used)
function setActiveFilter(activeBtn) {
  document.querySelectorAll(".filter-btn").forEach(b => {
    b.classList.replace("btn-primary", "btn-outline-primary");
    b.setAttribute("aria-pressed", "false");
  });
  if (activeBtn) {
    activeBtn.classList.replace("btn-outline-primary", "btn-primary");
    activeBtn.setAttribute("aria-pressed", "true");
  }
}

function resetProjects() {
  setActiveFilter(document.querySelector('.filter-btn[data-filter="all"]'));
  showProjects("all");
}

document.querySelectorAll(".filter-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    setActiveFilter(btn);
    showProjects(btn.dataset.filter);
  });
});

// Skill badges: show the projects that used that skill, then scroll to them
document.querySelectorAll(".skill-link").forEach(badge => {
  badge.addEventListener("click", () => {
    setActiveFilter(null);
    showProjects(badge.dataset.skill, badge.dataset.label);
    document.getElementById("projects").scrollIntoView();
    projectCount.focus();
  });
});

showProjects("all");

/* ---------- Feature 2: module grades by year (dynamic content) ---------- */
const grades = {
  1: [["Visual Design & User Experience", "B"], ["Computer Architecture", "B"], ["Software Development 1", "B"],
      ["Business & Information Systems", "C+"], ["Database Fundamentals", "C+"], ["Systems Analysis", "C"],
      ["Statistics", "C"], ["Critical Skills Development", "C"], ["Software Development 2", "C"],
      ["Social Media Communications", "C"], ["Operating Systems Fundamentals", "D"], ["Discrete Mathematics 1", "D"]],
  2: [["Discrete Mathematics", "B+"], ["Software Development 3", "B+"], ["Data Administration & Analysis", "B-"],
      ["Routing & Switching Essentials", "B-"], ["IT Scripting & Automation", "C+"], ["Information Security", "C+"],
      ["Software Quality Assurance & Testing", "C"], ["Advanced Database Technologies", "C"],
      ["Network Fundamentals", "C"], ["Project", "C"], ["Client-Side Web Development", "D"], ["Management Science", "D"]],
  3: [["Architecting on the Public Cloud", "B"], ["Digital Transformation", "B"], ["Big Data Technologies", "C"],
      ["Operating Systems", "C"], ["Advanced Routing & Switching", "C"]],
  4: [["Enterprise Cloud Provisioning & Networking", ""], ["Systems Operations & Developing on the Public Cloud", ""],
      ["Private Cloud Architecture", ""], ["Data Visualisation", ""], ["Deep Learning & Machine Learning", ""],
      ["Enterprise Security (Cloud & IoT)", ""], ["Enterprise Performance Architecture", ""],
      ["Digital Technology Strategy", ""]]
};

const gradeTable = document.getElementById("gradeTable");
const gradeHead = document.getElementById("gradeHead");
const gradeSummary = document.getElementById("gradeSummary");
const moduleSearch = document.getElementById("moduleSearch");
let currentYear = 4;

// Grade badge, or "In progress" for Year 4
const gradeCell = grade => grade ? `<span class="grade">${grade}</span>` : `<span class="text-muted small">In progress</span>`;

function showGrades(year) {
  currentYear = year;
  const modules = grades[year];
  gradeHead.innerHTML = `<tr><th scope="col">Module</th><th scope="col" class="text-end">Grade</th></tr>`;

  gradeTable.innerHTML = modules.map(([name, grade]) => `
    <tr><td>${name}</td><td class="text-end">${gradeCell(grade)}</td></tr>`).join("");

  // Short summary line above the table
  if (year == 4) {
    gradeSummary.textContent = `${modules.length} modules in progress this year.`;
  } else {
    const strong = modules.filter(([, g]) => g.startsWith("A") || g.startsWith("B")).length;
    gradeSummary.textContent = `${modules.length} modules completed, ${strong} at grade B or above.`;
  }
}

// Search every year at once and show which year each match is from
function searchModules(text) {
  const term = text.trim().toLowerCase();
  if (term === "") {                       // empty box: back to the chosen year
    document.querySelectorAll(".year-btn").forEach(b => b.classList.toggle("active", b.dataset.year == currentYear));
    showGrades(currentYear);
    return;
  }

  const matches = [];
  Object.keys(grades).forEach(year => {
    grades[year].forEach(([name, grade]) => {
      if (name.toLowerCase().includes(term)) matches.push([name, grade, year]);
    });
  });

  document.querySelectorAll(".year-btn").forEach(b => b.classList.remove("active"));
  gradeHead.innerHTML = `<tr><th scope="col">Module</th><th scope="col">Year</th><th scope="col" class="text-end">Grade</th></tr>`;

  if (matches.length === 0) {
    gradeTable.innerHTML = `<tr><td colspan="3" class="text-muted">No modules match "${text.trim()}". Try a shorter word, like "cloud".</td></tr>`;
    gradeSummary.textContent = "No matching modules.";
    return;
  }

  gradeTable.innerHTML = matches.map(([name, grade, year]) => `
    <tr><td>${name}</td><td>Year ${year}</td><td class="text-end">${gradeCell(grade)}</td></tr>`).join("");
  gradeSummary.textContent = `${matches.length} module${matches.length === 1 ? "" : "s"} found.`;
}

document.querySelectorAll(".year-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    moduleSearch.value = "";               // choosing a year clears the search
    document.querySelectorAll(".year-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    showGrades(btn.dataset.year);
  });
});

moduleSearch.addEventListener("input", () => searchModules(moduleSearch.value));

showGrades(4);

/* ---------- Feature 3: contact form ---------- */
const form = document.getElementById("contactForm");
const nameInput = document.getElementById("nameInput");
const emailInput = document.getElementById("emailInput");
const messageInput = document.getElementById("messageInput");
const charCount = document.getElementById("charCount");
const formStatus = document.getElementById("formStatus");

// Each field has its own rule
function checkField(input) {
  let ok = input.value.trim() !== "";
  if (input === emailInput) ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim());
  if (input === messageInput) ok = input.value.trim().length >= 10;
  input.classList.toggle("is-invalid", !ok);
  input.classList.toggle("is-valid", ok);
  return ok;
}

// Check a field when the user leaves it, then re-check as they type to fix it
[nameInput, emailInput, messageInput].forEach(input => {
  input.addEventListener("blur", () => checkField(input));
  input.addEventListener("input", () => {
    if (input.classList.contains("is-invalid")) checkField(input);
  });
});

// Live character counter for the message
messageInput.addEventListener("input", () => {
  charCount.textContent = `${messageInput.value.length} / 500`;
});

form.addEventListener("submit", event => {
  event.preventDefault();
  const allOk = [nameInput, emailInput, messageInput].map(checkField).every(Boolean);

  if (!allOk) {
    formStatus.innerHTML = `<div class="alert alert-danger mb-0">Some fields need fixing. Check the messages in red above.</div>`;
    form.querySelector(".is-invalid").focus();
    return;
  }

  // No server on GitHub Pages, so open a ready-to-send email instead
  const subject = encodeURIComponent(`Portfolio enquiry from ${nameInput.value.trim()}`);
  const body = encodeURIComponent(`${messageInput.value.trim()}\n\nFrom: ${nameInput.value.trim()} (${emailInput.value.trim()})`);
  window.location.href = `mailto:ravimananga44@gmail.com?subject=${subject}&body=${body}`;

  formStatus.innerHTML = `<div class="alert alert-success mb-0">Your email app has opened with the message ready. Press send there to reach me.</div>`;
});

/* ---------- Feature 4: copy contact details ---------- */
const copyToast = bootstrap.Toast.getOrCreateInstance(document.getElementById("copyToast"));
const copyToastText = document.getElementById("copyToastText");

document.querySelectorAll(".copy-btn").forEach(btn => {
  btn.addEventListener("click", async () => {
    const original = btn.textContent;
    try {
      await navigator.clipboard.writeText(btn.dataset.copy);
      copyToastText.textContent = `Copied ${btn.dataset.copy}`;
      btn.textContent = "Copied";
    } catch {
      copyToastText.textContent = "Copy didn't work. Select the text and copy it manually.";
    }
    copyToast.show();
    setTimeout(() => btn.textContent = original, 2000);
  });
});

/* ---------- Bootstrap tooltips (need switching on with JS) ---------- */
document.querySelectorAll('[data-bs-toggle="tooltip"]').forEach(el => new bootstrap.Tooltip(el));

/* ---------- Feature 5: back to top + footer year ---------- */
const backToTop = document.getElementById("backToTop");
const readProgress = document.getElementById("readProgress");
window.addEventListener("scroll", () => {
  backToTop.classList.toggle("show", window.scrollY > 600);

  // Reading progress: how far down the page the user has scrolled
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  readProgress.style.setProperty("--progress", `${(window.scrollY / scrollable) * 100}%`);
});
document.getElementById("year").textContent = new Date().getFullYear();

// Close the mobile menu after a link is tapped
document.querySelectorAll("#navLinks .nav-link").forEach(link => {
  link.addEventListener("click", () => {
    const menu = bootstrap.Collapse.getInstance(document.getElementById("navLinks"));
    if (menu) menu.hide();
  });
});

/* ---------- Feature 6: search sections and titles ----------
   Searches only the menu section names and the titles of things on the page
   (projects, jobs, qualifications, certifications, interests), then jumps there. */
const pageSearch = document.getElementById("pageSearch");
const searchStatus = document.getElementById("searchStatus");
const searchResults = document.getElementById("searchResults");

// The sections in the side menu (label, icon and where it goes)
const pageSections = [...document.querySelectorAll("#navLinks .nav-link")].map(link => ({
  id: link.getAttribute("href").slice(1),
  label: link.textContent.trim(),
  icon: link.querySelector("i").className
}));
const sectionInfo = id => pageSections.find(s => s.id === id) || pageSections[0];

// Build the list of things that can be found
function buildSearchIndex() {
  const index = pageSections.map(sec => ({ label: sec.label, section: sec.id, isSection: true }));

  // Project titles come from the project data, so they work whatever filter is on
  projects.forEach((p, i) => index.push({ label: p.title, section: "projects", project: i }));

  // Titles already written in the page (headings, certifications, skill groups)
  document.querySelectorAll("#main h3, #main h4, #skills dt, #skills .list-group-item span").forEach(el => {
    if (el.closest("#projectGrid")) return;            // projects are already covered above
    const holder = el.closest("section[id], header[id]");
    index.push({ label: el.textContent.trim(), section: holder ? holder.id : "home", element: el });
  });
  return index;
}
const searchIndex = buildSearchIndex();

function showResults(text) {
  const term = text.trim().toLowerCase();
  if (term.length < 2) {                 // wait for at least 2 letters
    hideResults();
    searchStatus.textContent = "";
    return;
  }

  const matches = searchIndex.filter(item => item.label.toLowerCase().includes(term)).slice(0, 8);
  if (matches.length === 0) {
    hideResults();
    searchStatus.textContent = `Nothing found for "${text.trim()}". Try a section name or a project title.`;
    return;
  }

  searchStatus.textContent = `${matches.length} result${matches.length === 1 ? "" : "s"}`;
  searchResults.innerHTML = matches.map((item, i) => {
    const sec = sectionInfo(item.section);
    return `
      <button type="button" data-result="${i}">
        <i class="${sec.icon}" aria-hidden="true"></i>
        <span class="result-label">${item.label}</span>
        ${item.isSection ? "" : `<span class="count">${sec.label}</span>`}
      </button>`;
  }).join("");
  searchResults.hidden = false;

  searchResults.querySelectorAll("button").forEach(btn => {
    btn.addEventListener("click", () => goToResult(matches[btn.dataset.result]));
  });
}

// Scroll to the chosen section or item
function goToResult(item) {
  let target;
  if (item.isSection) {
    target = document.getElementById(item.section);
  } else if (item.project !== undefined) {
    resetProjects();                       // make sure the card is showing
    target = document.getElementById(`project-${item.project}`);
  } else {
    target = item.element;
    const closedPanel = target.closest(".collapse:not(.show)");   // e.g. Other work experience
    if (closedPanel) bootstrap.Collapse.getOrCreateInstance(closedPanel).show();
  }

  hideResults();
  closeMobileMenu();
  target.scrollIntoView({ block: item.isSection ? "start" : "center" });
  searchStatus.textContent = `Showing ${item.label}`;
}

function hideResults() {
  searchResults.hidden = true;
  searchResults.innerHTML = "";
}

function closeMobileMenu() {
  const menu = bootstrap.Collapse.getInstance(document.getElementById("navLinks"));
  if (menu) menu.hide();
}

pageSearch.addEventListener("input", () => showResults(pageSearch.value));
pageSearch.addEventListener("focus", () => showResults(pageSearch.value));

pageSearch.addEventListener("keydown", event => {
  const first = searchResults.querySelector("button");
  if (event.key === "Enter") {             // Enter picks the top result
    event.preventDefault();
    if (first) first.click();
  }
  if (event.key === "ArrowDown" && first) { // move into the list
    event.preventDefault();
    first.focus();
  }
  if (event.key === "Escape") {            // Esc clears the search
    pageSearch.value = "";
    showResults("");
  }
});

// Arrow keys move through the results; Esc goes back to the box
searchResults.addEventListener("keydown", event => {
  const buttons = [...searchResults.querySelectorAll("button")];
  const i = buttons.indexOf(document.activeElement);
  if (event.key === "ArrowDown") { event.preventDefault(); (buttons[i + 1] || buttons[0]).focus(); }
  if (event.key === "ArrowUp") { event.preventDefault(); i <= 0 ? pageSearch.focus() : buttons[i - 1].focus(); }
  if (event.key === "Escape") { hideResults(); pageSearch.focus(); }
});

// Hide the list when the user clicks or tabs away from the search
document.querySelector(".page-search").addEventListener("focusout", event => {
  if (!event.currentTarget.contains(event.relatedTarget)) setTimeout(hideResults, 150);
});
