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

const ADMIN_PASSCODE = "admin@1234";
const feedbackEntries = [];

let activeDeptIndex = 0;

function init() {
  loadFeedbackEntries();
  wireAdmin();
}

function loadFeedbackEntries() {
  try {
    const saved = localStorage.getItem("feedbackEntries");
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) {
        parsed.forEach((entry) => feedbackEntries.push(entry));
      }
    }
  } catch (error) {
    console.warn("Unable to load feedback entries from storage:", error);
  }
}

function saveFeedbackEntries() {
  try {
    localStorage.setItem("feedbackEntries", JSON.stringify(feedbackEntries));
  } catch (error) {
    console.warn("Unable to save feedback entries to storage:", error);
  }
}

// Public form submission has been removed. Only admin access is displayed.

// ---------------- Admin chat ----------------

let adminPasscode = null;

function wireAdmin() {
  const trigger = document.getElementById("adminTrigger");
  const overlay = document.getElementById("passcodeOverlay");
  const cancelBtn = document.getElementById("passcodeCancel");
  const confirmBtn = document.getElementById("passcodeConfirm");
  const input = document.getElementById("passcodeInput");

  trigger.addEventListener("click", () => {
    overlay.classList.add("open");
    input.value = "";
    input.focus();
  });

  cancelBtn.addEventListener("click", () => overlay.classList.remove("open"));

  const adminPanel = document.getElementById("adminPanel");
  const downloadCsvBtn = document.getElementById("downloadCsvBtn");
  const viewSubmissionsBtn = document.getElementById("viewSubmissionsBtn");

  confirmBtn.addEventListener("click", () => {
    if (input.value === ADMIN_PASSCODE) {
      adminPasscode = input.value;
      overlay.classList.remove("open");
      adminPanel.style.display = "block";
      alert("Admin access granted. You can now download feedback as CSV or view submissions.");
    } else {
      alert("Incorrect admin passcode.");
      input.focus();
    }
  });

  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") confirmBtn.click();
  });

  downloadCsvBtn.addEventListener("click", downloadFeedbackCsv);
  viewSubmissionsBtn.addEventListener("click", showAdminList);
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

function ensureAdminAccess() {
  if (adminPasscode !== ADMIN_PASSCODE) {
    alert("Admin access only. Enter the admin passcode to view feedback.");
    return false;
  }
  return true;
}

function downloadFeedbackCsv() {
  if (!ensureAdminAccess()) return;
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

function buildAdminList() {
  const adminList = document.getElementById("adminList");
  if (!feedbackEntries.length) {
    adminList.innerHTML = "<p>No feedback has been submitted yet.</p>";
    return;
  }

  const headerRow = `
    <tr>
      <th>#</th>
      <th>Submitted At</th>
      <th>Department</th>
      <th>Evaluator Name</th>
      <th>Q1</th>
      <th>Q2</th>
      <th>Q3</th>
      <th>Q4</th>
      <th>Q5</th>
      <th>Q6</th>
      <th>Comments</th>
    </tr>
  `;

  const rows = feedbackEntries
    .map((entry, index) => {
      return `
        <tr>
          <td>${index + 1}</td>
          <td>${new Date(entry.submittedAt).toLocaleString()}</td>
          <td>${entry.department}</td>
          <td>${entry.evaluatorName || "Anonymous"}</td>
          <td>${entry.q1 ?? ""}</td>
          <td>${entry.q2 ?? ""}</td>
          <td>${entry.q3 ?? ""}</td>
          <td>${entry.q4 ?? ""}</td>
          <td>${entry.q5 ?? ""}</td>
          <td>${entry.q6 ?? ""}</td>
          <td>${entry.comments ? entry.comments.replace(/</g, "&lt;").replace(/>/g, "&gt;") : "(none)"}</td>
        </tr>
      `;
    })
    .join("");

  adminList.innerHTML = `
    <div class="admin-table-wrapper">
      <table class="admin-table">
        <thead>${headerRow}</thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
  `;
}

function showAdminList() {
  if (!ensureAdminAccess()) return;
  const adminList = document.getElementById("adminList");
  buildAdminList();
  adminList.style.display = "block";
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
      "Ask me anything about the feedback collected so far — e.g. \"Summarize HR feedback\" or \"Which department needs the most improvement?\"";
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
