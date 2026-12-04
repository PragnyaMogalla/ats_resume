const $ = (id) => document.getElementById(id);
let activeTab = "upload";
let selectedFile = null;
let selectedJDs = [];

const JD_TEMPLATES = {
  backend: { title: "Backend Developer", text: "We are seeking a Backend Developer to design, build and maintain scalable server-side applications. Required skills: Java or Python, Node.js, REST APIs, SQL, PostgreSQL or MySQL, data structures and algorithms, Git, authentication, debugging and microservices. Experience with Docker, cloud platforms, caching, testing and CI/CD is preferred. Strong problem-solving and communication skills are expected." },
  frontend: { title: "Frontend Developer", text: "We are looking for a Frontend Developer to build responsive, accessible and performant user interfaces. Required skills: JavaScript, TypeScript, HTML, CSS, React or Angular, responsive design, REST API integration, Git and browser debugging. Knowledge of state management, testing, performance optimization and UI/UX principles is preferred." },
  fullstack: { title: "Full Stack Developer", text: "Seeking a Full Stack Developer experienced in frontend and backend application development. Required skills: JavaScript, TypeScript, React, Node.js, Express, REST APIs, HTML, CSS, SQL or MongoDB, Git and authentication. Familiarity with cloud deployment, Docker, testing, CI/CD and responsive application design is an advantage." },
  dataanalyst: { title: "Data Analyst", text: "We are hiring a Data Analyst to transform business data into actionable insights. Required skills: SQL, Python or R, Excel, statistics, data cleaning, data visualization, dashboards, Power BI or Tableau, Pandas and communication. Experience with reporting, exploratory data analysis and presenting findings to stakeholders is preferred." },
  datascientist: { title: "Data Scientist", text: "Seeking a Data Scientist to develop analytical and predictive solutions. Required skills: Python, statistics, probability, SQL, Pandas, NumPy, scikit-learn, machine learning, data preprocessing, feature engineering, model evaluation and data visualization. Experience with experimentation, deployment and communicating insights is preferred." },
  ml: { title: "AI / Machine Learning Engineer", text: "We are looking for an AI and Machine Learning Engineer to develop and deploy intelligent systems. Required skills: Python, machine learning, deep learning, TensorFlow or PyTorch, scikit-learn, NumPy, Pandas, NLP, computer vision, model training, evaluation and feature engineering. Knowledge of APIs, cloud deployment and LLMs is a plus." },
  devops: { title: "Cloud / DevOps Engineer", text: "Seeking a Cloud / DevOps Engineer to automate infrastructure and delivery pipelines. Required skills: AWS, Azure or GCP, Linux, Docker, Kubernetes, CI/CD, Jenkins or GitHub Actions, Terraform, Git, scripting, monitoring and networking. Experience with cloud infrastructure, deployment automation and reliability is preferred." },
  cyber: { title: "Cybersecurity Analyst", text: "We are hiring a Cybersecurity Analyst to monitor systems and reduce security risks. Required skills: network security, cybersecurity fundamentals, Linux, TCP/IP, vulnerability assessment, OWASP, SIEM, incident response, firewalls and security monitoring. Knowledge of penetration testing, cryptography and tools such as Wireshark is beneficial." },
  java: { title: "Java Developer", text: "Seeking a Java Developer to build reliable enterprise applications. Required skills: Java, OOP, collections, exception handling, multithreading, Spring or Spring Boot, REST APIs, SQL, relational databases, data structures, algorithms, Maven, Git and unit testing. Knowledge of microservices and cloud platforms is preferred." },
  uiux: { title: "UI/UX Designer", text: "We are looking for a UI/UX Designer to create intuitive digital experiences. Required skills: Figma, wireframing, prototyping, user research, usability testing, interaction design, visual design, design systems, information architecture and responsive design. Strong collaboration and communication skills are expected." }
  ,python: { title: "Python Developer", text: "Required: Python, OOP, data structures, algorithms, REST APIs, FastAPI or Django, SQL, Git, unit testing and debugging. Preferred: Docker, Linux, cloud deployment, Redis, PostgreSQL and CI/CD." },
  mobile: { title: "Mobile Application Developer", text: "Required: Android or iOS development, Kotlin or Swift, Flutter or React Native, REST APIs, local storage, Git, debugging and mobile testing. Preferred: Firebase, app performance, push notifications and store deployment." },
  qa: { title: "QA Automation Engineer", text: "Required: test planning, test cases, automation testing, Selenium or Playwright or Cypress, API testing, Postman, SQL, defect tracking and programming fundamentals. Preferred: CI/CD, performance testing, JUnit, PyTest and test framework design." },
  architect: { title: "Software Architect", text: "Required: system design, software architecture, distributed systems, design patterns, APIs, microservices, scalability, security, cloud architecture and technical leadership. Preferred: event-driven architecture, high availability, observability and cost optimization." },
  dataeng: { title: "Data Engineer", text: "Required: Python, SQL, ETL/ELT, data pipelines, Apache Spark, data modeling and cloud data platforms. Preferred: Kafka, Airflow, dbt, Snowflake, Databricks, data lakes and orchestration." },
  sre: { title: "Site Reliability Engineer", text: "Required: Linux, cloud infrastructure, Kubernetes, Docker, CI/CD, monitoring, incident response, scripting and networking. Preferred: Prometheus, Grafana, Terraform, SLO/SLI, observability and capacity planning." },
  network: { title: "Network Engineer", text: "Required: TCP/IP, routing, switching, DNS, DHCP, firewalls, VPN, network troubleshooting and network security. Preferred: Wireshark, load balancing, cloud networking and network automation." },
  dba: { title: "Database Administrator", text: "Required: SQL, PostgreSQL or MySQL or Oracle, database design, indexing, query optimization, backup, recovery, security and performance tuning. Preferred: replication, high availability, Redis, MongoDB and cloud databases." },
  itsupport: { title: "IT Support / Systems Administrator", text: "Required: Windows or Linux administration, troubleshooting, networking, Active Directory, user support, ticketing and endpoint management. Preferred: Microsoft 365, Intune, ITIL, scripting and server administration." },
  embedded: { title: "Embedded / IoT Engineer", text: "Required: C or C++, embedded systems, microcontrollers, firmware, debugging, hardware interfaces and RTOS fundamentals. Preferred: Arduino, Raspberry Pi, ESP32, MQTT, I2C, SPI and UART." },
  blockchain: { title: "Blockchain Developer", text: "Required: Solidity, smart contracts, Ethereum, Web3, JavaScript or TypeScript, testing and cryptography fundamentals. Preferred: Hardhat, Foundry, security auditing, wallets and decentralized applications." },
  game: { title: "Game Developer", text: "Required: Unity or Unreal Engine, C# or C++, gameplay programming, debugging, algorithms and 3D fundamentals. Preferred: physics, graphics, optimization, shaders, multiplayer and version control." },
  erp: { title: "ERP / Salesforce Developer", text: "Required: Salesforce or SAP or Oracle ERP, business application customization, APIs, SQL, integration, debugging and technical documentation. Preferred: Apex, ABAP, CRM workflows, automation and enterprise integrations." },
  techba: { title: "Technical Systems Analyst", text: "Required: requirements analysis, system design, user stories, acceptance criteria, UML, APIs, SQL, Jira, Agile and technical documentation. Preferred: data modeling, process mapping, integration analysis and software testing." }
};

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
}
function checkBackend() {
  fetch(`${API_BASE}/api/health`).then((res) => { if (!res.ok) throw new Error("offline"); return res.json(); }).then(() => {
    $("apiStatus").className = "status online"; $("apiStatus").innerHTML = '<i id="statusDot"></i> Backend connected';
  }).catch(() => { $("apiStatus").className = "status offline"; $("apiStatus").innerHTML = '<i id="statusDot"></i> Backend unavailable'; });
}
checkBackend();

function switchTab(tab) {
  activeTab = tab;
  $("tabUploadBtn").classList.toggle("active", tab === "upload"); $("tabPasteBtn").classList.toggle("active", tab === "paste");
  $("tabUpload").classList.toggle("active", tab === "upload"); $("tabPaste").classList.toggle("active", tab === "paste");
  updateRunButton();
}
function updateRunButton() {
  const ready = activeTab === "upload" ? !!selectedFile : $("resumeInput").value.trim().length >= 30;
  $("runBtn").disabled = !ready;
  $("runBtn").querySelector("span").textContent = ready ? "Analyze my resume" : "Add a resume to begin";
}
$("resumeInput").addEventListener("input", () => {
  const count = $("resumeInput").value.trim().split(/\s+/).filter(Boolean).length;
  $("resumeWordCount").textContent = `${count} words`; updateRunButton();
});

const dropzone = $("dropzone"), fileInput = $("fileInput");
dropzone.addEventListener("click", () => fileInput.click());
dropzone.addEventListener("dragover", (event) => { event.preventDefault(); dropzone.classList.add("drag"); });
dropzone.addEventListener("dragleave", () => dropzone.classList.remove("drag"));
dropzone.addEventListener("drop", (event) => { event.preventDefault(); dropzone.classList.remove("drag"); if (event.dataTransfer.files[0]) handleFile(event.dataTransfer.files[0]); });
fileInput.addEventListener("change", (event) => { if (event.target.files[0]) handleFile(event.target.files[0]); });
function handleFile(file) {
  const ext = file.name.split(".").pop().toLowerCase();
  if (!["pdf", "docx", "txt"].includes(ext)) { $("fileStatusArea").innerHTML = '<div class="error-box">Unsupported file. Please choose a PDF, DOCX or TXT file.</div>'; return; }
  if (file.size > 10 * 1024 * 1024) { $("fileStatusArea").innerHTML = '<div class="error-box">The selected file is larger than 10 MB.</div>'; return; }
  selectedFile = file;
  const size = file.size > 1024 * 1024 ? `${(file.size / 1024 / 1024).toFixed(1)} MB` : `${Math.ceil(file.size / 1024)} KB`;
  $("fileStatusArea").innerHTML = `<div class="file-badge"><div class="file-icon">${ext.toUpperCase()}</div><div class="file-meta"><div class="file-name">${escapeHTML(file.name)}</div><div class="file-sub">${size} · Ready for analysis</div></div><button class="file-change" type="button" onclick="resetFile()">Remove</button></div>`;
  updateRunButton();
}
function resetFile() { selectedFile = null; fileInput.value = ""; $("fileStatusArea").innerHTML = ""; updateRunButton(); }

function loadSample() {
  switchTab("paste");
  $("resumeInput").value = `Jordan Alvarez\njordan.alvarez@email.com | +1 555 219 4482 | linkedin.com/in/jordanalvarez | github.com/jalvarez\n\nSUMMARY\nBackend-focused software engineer with 4 years of experience building distributed systems and scalable APIs.\n\nSKILLS\nPython, Java, JavaScript, SQL, AWS, Docker, PostgreSQL, Redis, Git, REST APIs, Node.js, data structures and algorithms\n\nEXPERIENCE\nSoftware Engineer — Northwind Systems (2022–Present)\n- Developed backend services supporting a checkout platform processing 25k transactions daily\n- Migrated 12 legacy endpoints to microservices and improved API response time by 30%\n- Implemented caching with Redis, reducing average latency by 35%\n\nSoftware Engineer I — Brightline Labs (2020–2022)\n- Built internal tools used by 30 engineers\n- Automated deployment pipeline using Docker and Jenkins, cutting release time by 50%\n\nPROJECTS\n- Designed a Python analytics API using PostgreSQL and Docker\n\nEDUCATION\nB.S. Computer Science — State University, 2020`;
  $("resumeWordCount").textContent = `${$("resumeInput").value.trim().split(/\s+/).length} words`;
  updateRunButton();
}

$("jdPreset").addEventListener("change", () => {
  const value = $("jdPreset").value;
  $("customJDWrap").classList.toggle("hidden", value !== "custom");
  if (value === "custom") $("jdInput").focus();
});
$("addJDButton").addEventListener("click", addJD);
function addJD() {
  const key = $("jdPreset").value;
  let jd;
  if (key === "custom") {
    const text = $("jdInput").value.trim();
    if (text.length < 30) { $("jdInput").focus(); $("jdInput").setCustomValidity("Please paste at least 30 characters of job description."); $("jdInput").reportValidity(); return; }
    $("jdInput").setCustomValidity("");
    jd = { title: `Custom role ${selectedJDs.filter((item) => item.title.startsWith("Custom role")).length + 1}`, text };
  } else if (key && JD_TEMPLATES[key]) {
    jd = JD_TEMPLATES[key];
  } else {
    return;
  }
  if (selectedJDs.some((item) => item.title === jd.title && item.text === jd.text)) return;
  selectedJDs.push({ ...jd });
  renderJDList();
  $("jdPreset").value = ""; $("customJDWrap").classList.add("hidden"); $("jdInput").value = "";
}
function removeJD(index) { selectedJDs.splice(index, 1); renderJDList(); }
function renderJDList() {
  $("jdCount").textContent = `${selectedJDs.length} job description${selectedJDs.length === 1 ? "" : "s"} selected`;
  $("jdList").innerHTML = selectedJDs.map((jd, index) => `<div class="jd-item"><span>${escapeHTML(jd.title)}</span><button type="button" aria-label="Remove ${escapeHTML(jd.title)}" onclick="removeJD(${index})">×</button></div>`).join("");
}

function makeFormData(jdText) {
  const formData = new FormData();
  if (jdText) formData.append("jdText", jdText);
  if (activeTab === "upload") formData.append("file", selectedFile);
  else formData.append("resumeText", $("resumeInput").value.trim());
  return formData;
}
async function analyzeOnce(jdText) {
  const response = await fetch(`${API_BASE}/api/analyze`, { method: "POST", body: makeFormData(jdText) });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error || "Analysis failed.");
  return data;
}
async function runAnalysis() {
  if (activeTab === "upload" && !selectedFile) return;
  if (activeTab === "paste" && $("resumeInput").value.trim().length < 30) return;
  const button = $("runBtn"); button.disabled = true; button.querySelector("span").textContent = "Analyzing resume…";
  const body = $("resultsBody");
  body.innerHTML = '<div class="empty-state"><div class="empty-art"><div class="empty-art-inner">…</div></div><h3>Reviewing your resume</h3><p>Checking structure, skills, achievements and career alignment.</p></div>';
  try {
    const base = await analyzeOnce("");
    const jdResults = selectedJDs.length ? await Promise.all(selectedJDs.map(async (jd) => ({ title: jd.title, result: await analyzeOnce(jd.text) }))) : [];
    renderResults(base, jdResults);
  } catch (error) {
    body.innerHTML = `<div class="error-box">${escapeHTML(error.message)}<br><br>Confirm the backend is running at ${escapeHTML(API_BASE)} and try again.</div>`;
  } finally { button.disabled = false; updateRunButton(); }
}

function scoreColor(score) { return score >= 80 ? "var(--green)" : score >= 55 ? "var(--yellow)" : "var(--red)"; }
function renderResults(result, jdResults) {
  const score = Math.max(0, Math.min(100, Number(result.score) || 0));
  const circumference = 2 * Math.PI * 58;
  const offset = circumference * (1 - score / 100);
  let html = `<div class="console"><div>$ resumeiq --analyze</div><div>→ parsing resume and checking ATS structure</div><div>→ evaluating skills and career-domain signals</div><div>→ scoring completed <span class="ok">✓</span></div></div>`;
  html += `<div class="score-overview"><div class="score-dial"><svg viewBox="0 0 140 140"><circle class="track" cx="70" cy="70" r="58"/><circle class="progress" cx="70" cy="70" r="58" stroke="${scoreColor(score)}" stroke-dasharray="${circumference}" stroke-dashoffset="${offset}"/></svg><div class="score-dial-content"><strong style="color:${scoreColor(score)}">${score}</strong><span>OUT OF 100</span></div></div><div class="score-copy"><div class="kicker">GENERAL RESUME SCORE</div><h3>${escapeHTML(result.grade || (score >= 80 ? "Strong profile" : score >= 55 ? "Good foundation" : "Room to improve"))}</h3><p>${score >= 85 ? "Your resume has a strong overall foundation. Focus on tailoring it to individual opportunities." : score >= 70 ? "Your resume has a solid foundation. Address the improvement points and tailor the content to each role." : score >= 50 ? "There are several opportunities to strengthen structure, evidence and relevant skills." : "Start with the key structure and content improvements below to make your experience easier to assess."}</p><div class="score-stats"><span class="stat-pill error">${result.counts?.error ?? 0} errors</span><span class="stat-pill warning">${result.counts?.warning ?? 0} warnings</span><span class="stat-pill pass">${result.counts?.pass ?? 0} passed</span></div></div></div>`;

  html += `<section class="report-section"><div class="report-title"><h3>Resume quality breakdown</h3><small>General ATS assessment</small></div><div class="category-grid">${(result.categories || []).map((item) => { const pct = item.max ? Math.round(item.score / item.max * 100) : 0; return `<div class="category-row"><div class="category-top"><span>${escapeHTML(item.name)}</span><b>${item.score}/${item.max}</b></div><div class="bar-track"><div class="bar-fill" style="width:${pct}%"></div></div></div>`; }).join("")}</div></section>`;

  const domains = result.domainRecommendations || [];
  const format = result.formattingAssessment || {};
  html += `<section class="report-section"><div class="report-title"><h3>ATS format & parser assessment</h3><small>${escapeHTML(String(format.sourceType || "text").toUpperCase())} · layout score ${Number(format.layoutScore ?? 0)}/10</small></div><p class="helper">${format.likelyMultiColumn ? "Possible multi-column PDF layout detected. Single-column layouts are generally safer for text-based parsing." : "No strong multi-column signal was detected in the extracted file structure."} ${format.tables ? `${format.tables} table(s) detected in the DOCX structure; complex tables can disrupt reading order.` : ""}</p><p class="helper">${escapeHTML(format.limitations || "Layout checks are heuristic and cannot guarantee compatibility with every ATS.")}</p></section>`;

  html += `<section class="report-section"><div class="report-title"><h3>Best-fit career domains</h3><small>Based on skills found in your resume</small></div>`;
  if (domains.length) {
    html += `<div class="domain-grid">${domains.slice(0, 3).map((domain, index) => `<article class="domain-card ${index === 0 ? "top-fit" : ""}"><div class="domain-head"><strong>${escapeHTML(domain.domain)}</strong><span class="fit-score">${domain.score}%</span></div><div class="department">${escapeHTML(domain.department)}</div><div class="bar-track"><div class="bar-fill" style="width:${domain.score}%"></div></div><div class="skill-label">MATCHING SKILLS</div><div class="chips">${domain.matchedSkills.map((skill) => `<span class="chip">${escapeHTML(skill)}</span>`).join("")}</div><div class="role-line"><b>Possible roles:</b> ${domain.roles.map(escapeHTML).join(" · ")}</div>${domain.missingSkills?.length ? `<div class="skill-label">RELATED SKILLS TO DEVELOP</div><div class="chips">${domain.missingSkills.slice(0, 4).map((skill) => `<span class="chip missing">${escapeHTML(skill)}</span>`).join("")}</div>` : ""}</article>`).join("")}</div><p class="helper" style="margin-top:9px">Fit percentages are heuristic indicators based on recognized resume keywords, not a prediction of hiring outcomes. A low or absent domain score may simply mean relevant skills were not explicitly stated.</p>`;
  } else html += `<p class="helper">Not enough domain-specific skills were recognized. Add a clearly labelled skills section and list tools you have genuinely used.</p>`;
  html += `</section>`;

  if (jdResults.length) {
    html += `<section class="report-section"><div class="report-title"><h3>Job description compatibility</h3><small>Independent weighted score per JD · general ATS score stays separate</small></div>`;
    html += jdResults.map(({ title, result: jdResult }) => {
      const match = jdResult.jdMatch || { matchPct: 0, matched: [], missing: [] };
      return `<div class="jd-result"><div class="jd-result-head"><strong>${escapeHTML(title)} · JOB FIT SCORE</strong><b>${match.matchPct}%</b></div><div class="bar-track"><div class="bar-fill" style="width:${match.matchPct}%"></div></div><p><strong>${escapeHTML(match.scoreLabel || "Role alignment")}</strong> · ${match.matched.length} matched · ${match.missing.length} missing · ${match.requiredMissing || 0} mandatory gaps</p><p>${escapeHTML(match.note || "Each JD is scored independently against its own requirements.")}</p>${match.matched.length ? `<div class="skill-label">MATCHED REQUIREMENTS</div><div class="chips">${match.matched.map((skill) => `<span class="chip">${escapeHTML(skill)}</span>`).join("")}</div>` : ""}${match.missing.length ? `<div class="skill-label">MISSING REQUIREMENTS</div><div class="chips">${match.missing.map((skill) => `<span class="chip missing">${escapeHTML(skill)}</span>`).join("")}</div>` : ""}${match.experienceGap ? `<p class="helper">${escapeHTML(match.experienceGap)}</p>` : ""}<p>General ATS quality above remains unchanged by design. This role-fit score is recalculated for this specific JD; mandatory skills and experience evidence carry more weight than a simple keyword count.</p></div>`;
    }).join("");
    html += `</section>`;
  } else {
    html += `<section class="report-section"><div class="report-title"><h3>Job description compatibility</h3><small>Optional</small></div><p class="helper">No job descriptions selected. Add one or more roles on the left to see a separate keyword-match score for each.</p></section>`;
  }

  html += `<section class="report-section"><div class="report-title"><h3>Actionable resume diagnostics</h3><small>${(result.diagnostics || []).length} checks</small></div>`;
  const groups = [{ key: "error", title: "PRIORITY FIXES" }, { key: "warning", title: "RECOMMENDED IMPROVEMENTS" }, { key: "pass", title: "PASSED CHECKS" }];
  for (const group of groups) {
    const items = (result.diagnostics || []).filter((item) => item.status === group.key);
    if (!items.length) continue;
    html += `<div class="diag-group-title">${group.title}</div>`;
    html += items.map((item) => `<div class="diag ${group.key}"><div class="diag-mark">${group.key === "error" ? "!" : group.key === "warning" ? "↗" : "✓"}</div><div class="diag-content"><strong>${escapeHTML(item.tag)}</strong><p>${escapeHTML(item.msg)}</p>${item.sug ? `<small>Suggestion: ${escapeHTML(item.sug)}</small>` : ""}</div></div>`).join("");
  }
  html += `</section>`;

  html += `<section class="report-section"><div class="report-title"><h3>Technical keywords detected</h3><small>${result.kwTotal || 0} total</small></div>`;
  for (const [category, terms] of Object.entries(result.kwFound || {})) if (terms.length) html += `<div class="keyword-category"><strong>${escapeHTML(category)}</strong><div class="chips">${terms.map((term) => `<span class="chip">${escapeHTML(term)}</span>`).join("")}</div></div>`;
  html += `</section>`;
  if (result.extractedText) html += `<section class="report-section"><details class="extract-preview"><summary>Preview extracted resume text (${result.wordCount || 0} words)</summary><pre>${escapeHTML(result.extractedText.slice(0, 3500))}${result.extractedText.length > 3500 ? "\n…" : ""}</pre></details></section>`;
  $("resultsBody").innerHTML = html;
}

window.switchTab = switchTab;
window.loadSample = loadSample;
window.resetFile = resetFile;
window.removeJD = removeJD;
window.runAnalysis = runAnalysis;
