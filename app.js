const DEPARTMENTS = [
  {
    key: "IT Support",
    label: "IT Support",
    questions: [
      "How would you rate IT's responsiveness to support requests/tickets raised by your team this year?",
      "How effective was IT in resolving issues fully, without repeat escalations?",
      "How well did IT support the rollout of new tools/systems affecting your operations?",
      "How clearly did IT communicate about planned downtimes, upgrades, or outages?",
      "How well does IT understand your department's specific operational needs?",
      "Overall, how satisfied are you with IT support this year?",
    ],
    openEnded: "What is one area where IT could improve to better support your team next year?",
  },
  {
    key: "HR",
    label: "HR",
    questions: [
      "How would you rate HR's responsiveness to employee-related queries/issues from your team?",
      "How effective was HR in supporting onboarding, transfers, and offboarding for your department?",
      "How well did HR handle employee grievances or conflicts within your team?",
      "How clear and timely was HR's communication on policy changes and compliance requirements?",
      "How well did HR support the performance management/appraisal cycle this year?",
      "Overall, how satisfied are you with HR support this year?",
    ],
    openEnded: "What is one area where HR could better support your team's people needs next year?",
  },
  {
    key: "Talent Acquisition",
    label: "Talent Acquisition",
    questions: [
      "How would you rate TA's turnaround time in filling open positions for your team?",
      "How would you rate the quality and fit of candidates sourced for your roles?",
      "How well did TA understand your role requirements and team-specific needs?",
      "How satisfied are you with communication and status updates during the hiring process?",
      "How well did TA handle urgent or high-volume hiring needs this year?",
      "Overall, how satisfied are you with TA support this year?",
    ],
    openEnded: "What is one area where TA could improve to better support your hiring needs next year?",
  },
  {
    key: "Business Development",
    label: "Business Dev.",
    questions: [
      "How effectively did BD keep you informed of new business/client requirements affecting your operations?",
      "How well did BD coordinate with your team during client onboarding or account transitions?",
      "How realistic and feasible were commitments made to clients regarding your team's operational capacity?",
      "How well did BD collaborate with your team on pricing, SOWs, or scope discussions?",
      "How responsive was BD to operational concerns or feedback raised by your team?",
      "Overall, how satisfied are you with BD's collaboration with operations this year?",
    ],
    openEnded: "What is one area where BD could improve collaboration with operations next year?",
  },
  {
    key: "Marketing",
    label: "Marketing",
    questions: [
      "How well did Marketing support promotion of your team's services/capabilities (internally or externally)?",
      "How effective was Marketing's collaboration with your team on collateral, case studies, or content requests?",
      "How accurately did Marketing understand and represent your department's work?",
      "How satisfied are you with turnaround time on marketing requests/deliverables for your team?",
      "How well did Marketing support events, campaigns, or client-facing initiatives involving your team?",
      "Overall, how satisfied are you with Marketing support this year?",
    ],
    openEnded: "What is one area where Marketing could improve support to your team next year?",
  },
  {
    key: "Finance",
    label: "Finance",
    questions: [
      "How would you rate Finance's turnaround time on invoice processing, reimbursements, and payment requests for your team?",
      "How accurate and reliable were the financial reports/budget data Finance provided to support your decisions?",
      "How well did Finance support your team's budgeting and forecasting needs this year?",
      "How responsive was Finance to queries or issues raised by your team (approvals, expense clarifications, etc.)?",
      "How clearly did Finance communicate policy changes, compliance requirements, or audit needs affecting your team?",
      "Overall, how satisfied are you with Finance support this year?",
    ],
    openEnded: "What is one area where Finance could improve to better support your team next year?",
  },
];

const RATING_CAPTIONS = ["Poor", "Below Exp.", "Meets Exp.", "Exceeds Exp.", "Outstanding"];

const DEMO_MODE = true;
const ADMIN_PASSCODE = "admin123";
const feedbackEntries = [];

let activeDeptIndex = 0;

function init() {
  if (DEMO_MODE) {
    document.getElementById("demoBanner").style.display = "block";
  }
  renderTabs();
  renderForm(activeDeptIndex);
  wireAdmin();
}

function renderTabs() {
  const tabsEl = document.getElementById("tabs");
  tabsEl.innerHTML = "";
  DEPARTMENTS.forEach((dept, i) => {
    const btn = document.createElement("button");
    btn.className = "tab-btn" + (i === activeDeptIndex ? " active" : "");
    btn.textContent = dept.label;
    btn.addEventListener("click", () => {
      activeDeptIndex = i;
      renderTabs();
      renderForm(i);
    });
    tabsEl.appendChild(btn);
  });
}

function renderForm(index) {
  const dept = DEPARTMENTS[index];
  const container = document.getElementById("formContainer");
  container.innerHTML = "";

  const card = document.createElement("div");
  card.className = "card";

  card.innerHTML = `
    <h2>${dept.label} &mdash; Annual Feedback</h2>
    <p class="subtitle">To be completed by Operations Heads as part of the annual support function evaluation.</p>
    <div class="legend">Rating scale: 1 = Poor &nbsp;&middot;&nbsp; 2 = Below Expectations &nbsp;&middot;&nbsp; 3 = Meets Expectations &nbsp;&middot;&nbsp; 4 = Exceeds Expectations &nbsp;&middot;&nbsp; 5 = Outstanding</div>
  `;

  const form = document.createElement("form");
  form.id = "feedbackForm";

  const nameField = document.createElement("div");
  nameField.className = "field";
  nameField.innerHTML = `<label for="evaluatorName">Your Name</label><input type="text" id="evaluatorName" required placeholder="e.g. Priya Sharma" />`;
  form.appendChild(nameField);

  dept.questions.forEach((q, qi) => {
    const block = document.createElement("div");
    block.className = "question-block";
    const ratingOptions = [1, 2, 3, 4, 5]
      .map(
        (n) => `
        <div class="rating-option">
          <input type="radio" name="q${qi + 1}" id="q${qi + 1}_${n}" value="${n}" required />
          <label for="q${qi + 1}_${n}">${n}<span class="rating-caption">${RATING_CAPTIONS[n - 1]}</span></label>
        </div>`,
      )
      .join("");
    block.innerHTML = `
      <div class="question-text"><strong>Q${qi + 1}.</strong> ${q}</div>
      <div class="rating-group">${ratingOptions}</div>
    `;
    form.appendChild(block);
  });

  const commentsField = document.createElement("div");
  commentsField.className = "field";
  commentsField.style.marginTop = "18px";
  commentsField.innerHTML = `<label for="comments">Q${dept.questions.length + 1}. ${dept.openEnded}</label><textarea id="comments" placeholder="Optional, but appreciated"></textarea>`;
  form.appendChild(commentsField);

  const submitBtn = document.createElement("button");
  submitBtn.type = "submit";
  submitBtn.className = "submit-btn";
  submitBtn.textContent = "Submit Feedback";
  form.appendChild(submitBtn);

  const statusMsg = document.createElement("div");
  statusMsg.className = "status-msg";
  statusMsg.id = "statusMsg";
  form.appendChild(statusMsg);

  form.addEventListener("submit", (e) => handleSubmit(e, dept, submitBtn, statusMsg, form));

  card.appendChild(form);
  container.appendChild(card);
}

async function handleSubmit(e, dept, submitBtn, statusMsg, form) {
  e.preventDefault();
  statusMsg.className = "status-msg";

  const evaluatorName = document.getElementById("evaluatorName").value.trim();
  const comments = document.getElementById("comments").value.trim();
  const ratings = {};
  for (let i = 1; i <= dept.questions.length; i++) {
    const checked = form.querySelector(`input[name="q${i}"]:checked`);
    if (!checked) {
      statusMsg.textContent = "Please answer every rating question before submitting.";
      statusMsg.className = "status-msg error";
      return;
    }
    ratings[`q${i}`] = parseInt(checked.value, 10);
  }

  submitBtn.disabled = true;
  submitBtn.textContent = "Submitting...";

  try {
    await new Promise((r) => setTimeout(r, 500));
    feedbackEntries.push({
      submittedAt: new Date().toISOString(),
      department: dept.label,
      evaluatorName,
      comments,
      ...ratings,
    });
    statusMsg.textContent = "Feedback is simulated locally. No database is connected.";
    statusMsg.className = "status-msg success";
    form.reset();
  } catch (err) {
    statusMsg.textContent = "Something went wrong submitting your feedback: " + (err.message || err);
    statusMsg.className = "status-msg error";
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = "Submit Feedback";
  }
}

// ---------------- Admin chat ----------------

let adminPasscode = null;

function wireAdmin() {
  const trigger = document.getElementById("adminTrigger");
  const overlay = document.getElementById("passcodeOverlay");
  const cancelBtn = document.getElementById("passcodeCancel");
  const confirmBtn = document.getElementById("passcodeConfirm");
  const input = document.getElementById("passcodeInput");
  const chatPanel = document.getElementById("chatPanel");
  const closeChat = document.getElementById("closeChat");
  const askBtn = document.getElementById("askBtn");
  const questionInput = document.getElementById("questionInput");

  trigger.addEventListener("click", () => {
    overlay.classList.add("open");
    input.value = "";
    input.focus();
  });

  cancelBtn.addEventListener("click", () => overlay.classList.remove("open"));

  const adminPanel = document.getElementById("adminPanel");
  const downloadCsvBtn = document.getElementById("downloadCsvBtn");

  confirmBtn.addEventListener("click", () => {
    if (input.value === ADMIN_PASSCODE) {
      adminPasscode = input.value;
      overlay.classList.remove("open");
      adminPanel.style.display = "block";
      alert("Admin access granted. You can now download feedback as CSV.");
    } else {
      alert("Incorrect admin passcode.");
      input.focus();
    }
  });

  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") confirmBtn.click();
  });

  closeChat.addEventListener("click", () => chatPanel.classList.remove("open"));

  downloadCsvBtn.addEventListener("click", downloadFeedbackCsv);
  askBtn.addEventListener("click", () => askQuestion(questionInput, askBtn));
  questionInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      askQuestion(questionInput, askBtn);
    }
  });
}

function appendChatMsg(role, html) {
  const log = document.getElementById("chatLog");
  const msg = document.createElement("div");
  msg.className = "chat-msg " + role;
  msg.innerHTML = html;
  log.appendChild(msg);
  log.scrollTop = log.scrollHeight;
  return msg;
}

function createFeedbackCsv(entries) {
  if (!entries.length) return "";
  const headers = [
    "Submitted At",
    "Department",
    "Evaluator Name",
    "Comments",
    "Q1",
    "Q2",
    "Q3",
    "Q4",
    "Q5",
    "Q6",
  ];
  const rows = entries.map((entry) => {
    const row = [
      entry.submittedAt,
      entry.department,
      entry.evaluatorName,
      entry.comments.replace(/"/g, '""'),
    ];
    for (let i = 1; i <= 6; i += 1) {
      row.push(entry[`q${i}`] ?? "");
    }
    return row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(",");
  });
  return [headers.map((h) => `"${h}"`).join(","), ...rows].join("\n");
}

function downloadFeedbackCsv() {
  const csv = createFeedbackCsv(feedbackEntries);
  if (!csv) {
    alert("No feedback has been submitted yet.");
    return;
  }
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "feedback-entries.csv";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

function formatAiText(text) {
  const escaped = text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
  const lines = escaped.split("\n");
  let html = "";
  let inList = false;
  for (const line of lines) {
    const trimmed = line.trim();
    if (/^[-*]\s+/.test(trimmed)) {
      if (!inList) {
        html += "<ul>";
        inList = true;
      }
      html += `<li>${trimmed.replace(/^[-*]\s+/, "").replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")}</li>`;
    } else {
      if (inList) {
        html += "</ul>";
        inList = false;
      }
      if (trimmed) {
        html += `<p>${trimmed.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")}</p>`;
      }
    }
  }
  if (inList) html += "</ul>";
  return html || "<p>(empty response)</p>";
}

async function askQuestion(questionInput, askBtn) {
  const question = questionInput.value.trim();
  if (!question) return;

  appendChatMsg("user", question.replace(/&/g, "&amp;").replace(/</g, "&lt;"));
  questionInput.value = "";
  askBtn.disabled = true;
  const typingMsg = appendChatMsg("ai typing", "Thinking...");

  try {
    await new Promise((r) => setTimeout(r, 700));
    const answer =
      "**Note:** The AI assistant is running in demo mode with no Supabase backend connected.\n\n- Try asking things like \"Summarize HR feedback\" or \"Which department needs the most improvement?\"";
    typingMsg.remove();
    appendChatMsg("ai", formatAiText(answer));
  } catch (err) {
    typingMsg.remove();
    appendChatMsg("error", "Error: " + (err.message || err));
  } finally {
    askBtn.disabled = false;
  }
}

init();
