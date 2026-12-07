/* ==========================================================
   Ravi Mananga portfolio – JavaScript features
   1. Project cards built from data, with filter buttons
   2. Module grades explorer by year
   3. Contact form checks, character counter and email draft
   4. Copy contact details to the clipboard
   5. Back-to-top button and current year in the footer
   ========================================================== */

/* ---------- Feature 1: projects (dynamic content + filter) ---------- */
const projects = [
  {
    title: "Final Year Project: Secure Workload Identity, Secrets & Key Management",
    when: "Year 4, in progress",
    category: "cloud",
    summary: "How should a college running Kubernetes across on-prem Ubuntu servers and the cloud manage passwords, API keys and identities?",
    details: "I'm comparing cloud-native, self-hosted and hybrid approaches against real risk scenarios, such as a compromised workload or a departing admin. Each option is measured on time to revoke access, blast radius, audit coverage, cost and admin effort, to recommend what a small IT team can realistically sustain.",
    tags: ["Kubernetes", "Ubuntu", "Secrets management", "Cloud"]
  },
  {
    title: "Transforming Healthcare Innovation Challenge",
    when: "2025, team challenge",
    category: "cloud",
    summary: "Designed and pitched a hospital dashboard app addressing a real-world healthcare challenge.",
    details: "Working in a team under the event's time limit, we built the concept and demonstrated working functionality on AWS. I learned several AWS services on the fly to get the demo running.",
    tags: ["AWS", "Teamwork", "Pitching"]
  },
  {
    title: "Luggage Tracker",
    when: "Year 2, team project",
    category: "web",
    summary: "A luggage-tracking platform where users track their bags and receive notifications.",
    details: "Built with Bash, Supabase, HTML/Bootstrap, Git and Azure, including relational data modelling with foreign keys across several product categories. When merge conflicts kept overwriting work, I introduced a feature-branch Git workflow with review before merging and wrote a walkthrough for the team. Conflicts dropped noticeably and we submitted on time.",
    tags: ["Bootstrap", "Supabase", "Bash", "Git", "Azure"]
  },
  {
    title: "Network Design Coursework",
    when: "Years 2 and 3",
    category: "networking",
    summary: "Designed and tested network topologies in Cisco Packet Tracer.",
    details: "Across Network Fundamentals, Routing & Switching Essentials and Advanced Routing & Switching, I configured VLANs, NAT, ACLs and routing, then tested each topology to confirm traffic flowed as designed.",
    tags: ["Cisco", "Packet Tracer", "VLANs", "ACLs"]
  },
  {
    title: "User Personas and Storyboards",
    when: "On-campus internship, 2026",
    category: "ux",
    summary: "Researched user pain points and turned them into personas and storyboards in Figma.",
    details: "The personas and storyboards were used to understand what end users struggle with and to shape better digital tools for them.",
    tags: ["Figma", "UX research"]
  }
];

const projectGrid = document.getElementById("projectGrid");
const projectCount = document.getElementById("projectCount");

function showProjects(filter) {
  // Keep only the projects that match the chosen filter
  const list = projects.filter(p => filter === "all" || p.category === filter);

  // Build one card per project
  projectGrid.innerHTML = list.map((p, i) => `
    <div class="col-12 col-md-6 col-lg-4">
      <article class="card project-card h-100">
        <div class="card-body d-flex flex-column">
          <p class="project-when mb-1">${p.when}</p>
          <h3 class="h5 card-title">${p.title}</h3>
          <p class="card-text">${p.summary}</p>
          <div id="details-${filter}-${i}" class="collapse"><p class="card-text">${p.details}</p></div>
          <div class="mt-auto">
            <div class="mb-3">${p.tags.map(t => `<span class="badge tag">${t}</span>`).join("")}</div>
            <button class="btn btn-sm btn-outline-primary" type="button" data-bs-toggle="collapse"
                    data-bs-target="#details-${filter}-${i}" aria-expanded="false"
                    aria-controls="details-${filter}-${i}">Show details</button>
          </div>
        </div>
      </article>
    </div>`).join("");

  // Tell the user (and screen readers) how many projects are showing
  projectCount.textContent = `Showing ${list.length} of ${projects.length} projects`;

  // Swap the button text when details open or close
  projectGrid.querySelectorAll(".collapse").forEach(panel => {
    const btn = projectGrid.querySelector(`[data-bs-target="#${panel.id}"]`);
    panel.addEventListener("shown.bs.collapse", () => btn.textContent = "Hide details");
    panel.addEventListener("hidden.bs.collapse", () => btn.textContent = "Show details");
  });
}

document.querySelectorAll(".filter-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    // Highlight the chosen filter only
    document.querySelectorAll(".filter-btn").forEach(b => {
      b.classList.replace("btn-primary", "btn-outline-primary");
      b.setAttribute("aria-pressed", "false");
    });
    btn.classList.replace("btn-outline-primary", "btn-primary");
    btn.setAttribute("aria-pressed", "true");
    showProjects(btn.dataset.filter);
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
const gradeSummary = document.getElementById("gradeSummary");

function showGrades(year) {
  const modules = grades[year];

  gradeTable.innerHTML = modules.map(([name, grade]) => `
    <tr>
      <td>${name}</td>
      <td class="text-end">${grade ? `<span class="grade">${grade}</span>` : `<span class="text-muted small">In progress</span>`}</td>
    </tr>`).join("");

  // Short summary line above the table
  if (year == 4) {
    gradeSummary.textContent = `${modules.length} modules in progress this year.`;
  } else {
    const strong = modules.filter(([, g]) => g.startsWith("A") || g.startsWith("B")).length;
    gradeSummary.textContent = `${modules.length} modules completed, ${strong} at grade B or above.`;
  }
}

document.querySelectorAll(".year-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".year-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    showGrades(btn.dataset.year);
  });
});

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
window.addEventListener("scroll", () => {
  backToTop.classList.toggle("show", window.scrollY > 600);
});
document.getElementById("year").textContent = new Date().getFullYear();

// Close the mobile menu after a link is tapped
document.querySelectorAll("#navLinks .nav-link").forEach(link => {
  link.addEventListener("click", () => {
    const menu = bootstrap.Collapse.getInstance(document.getElementById("navLinks"));
    if (menu) menu.hide();
  });
});
