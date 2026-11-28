/* ============================================================
   Brenda's scripted chatbot. Free, runs in the browser.
   To change answers, edit the QA list below.
   ============================================================ */

// ---- EDIT THESE ----
const CONFIG = {
  email: "lar.data01@gmail.com",          // <-- put your real email here
  linkedin: "https://www.linkedin.com/in/brenda-larh",
  x: "https://x.com/Brenda_LARH",
};

// Each entry: keywords that trigger it, and the answer.
const QA = [
  {
    id: "who",
    label: "Who is Brenda?",
    keys: ["who", "brenda", "about", "yourself", "introduce", "tell me about", "background"],
    answer: "Brenda Chepngeno is a final-year BSc Data Science and Analytics student and the founder of LARH Data Hub. Brenda turns data into decisions and teaches the data ecosystem through training and workshops."
  },
  {
    id: "tools",
    label: "What tools does Brenda use?",
    keys: ["tools", "skills", "python", "sql", "excel", "power bi", "powerbi", "tableau", "r ", "software", "tech", "stack", "know", "programming"],
    answer: "Brenda works with Python, R, SQL, Excel, Power BI and Tableau, plus HTML, CSS, JavaScript and GitHub. Brenda also understands data engineering, data architecture, BI and data governance concepts."
  },
  {
    id: "experience",
    label: "Work experience?",
    keys: ["experience", "work", "job shadow", "shadowing", "bank", "dtb", "diamond", "intern", "internship", "worked"],
    answer: "In August 2026 Brenda did job shadowing at Diamond Trust Bank's head office, seeing day-to-day work in data engineering, data science, BI, data architecture, cloud, IT infrastructure and data and IT governance. Brenda received a letter of recommendation from the bank."
  },
  {
    id: "education",
    label: "Education?",
    keys: ["education", "study", "studying", "degree", "university", "school", "student", "bsc", "qualification", "graduate"],
    answer: "Brenda is in the final year of a BSc in Data Science and Analytics."
  },
  {
    id: "hire",
    label: "Is Brenda open to jobs?",
    keys: ["hire", "hiring", "job", "role", "position", "available", "open to", "recruit", "vacancy", "employ", "opportunity"],
    answer: "Yes! Brenda is open to entry-level roles in data analytics, data engineering, data science, business intelligence and data governance. You can download the CV from the top of the page or send a message through the booking form."
  },
  {
    id: "services",
    label: "What does LARH Data Hub offer?",
    keys: ["larh", "hub", "services", "offer", "training", "workshop", "teach", "class", "course", "consult", "company", "business"],
    answer: "LARH Data Hub offers:\n• Data analytics and BI training (Excel, SQL, Power BI, Tableau)\n• Data ecosystem workshops\n• Data governance awareness sessions\n• Career guidance for students\nIt serves students, professionals, companies and public institutions."
  },
  {
    id: "book",
    label: "How do I book a session?",
    keys: ["book", "booking", "schedule", "session", "price", "cost", "fee", "charge", "rates", "how much", "pay"],
    answer: "Use the booking form in the 'Book me' section of this page. Share what you need and your organisation, and Brenda will reply with options and pricing. Pricing depends on group size and topic."
  },
  {
    id: "contact",
    label: "How do I contact Brenda?",
    keys: ["contact", "email", "reach", "phone", "call", "linkedin", "twitter", "x", "follow", "social", "message", "talk", "connect"],
    answer: () => `You can email Brenda at ${CONFIG.email}, use the booking form on this page, connect on LinkedIn: ${CONFIG.linkedin}, or follow on X: ${CONFIG.x}`
  },
  {
    id: "projects",
    label: "Projects?",
    keys: ["project", "projects", "portfolio", "built", "website", "travel", "github", "code"],
    answer: "Brenda built this website and chatbot (hosted free on GitHub Pages) and is working on a website for a travel boutique company. See github.com/blarh-hub for code."
  },
  {
    id: "ecosystem",
    label: "What is the data ecosystem?",
    keys: ["ecosystem", "what is data", "data engineering", "data science", "governance", "difference", "career", "start", "learn", "beginner"],
    answer: "The data ecosystem is everything that moves data from raw to useful:\n• Data engineering builds pipelines that collect and store data\n• Data analytics and BI turn it into reports and dashboards\n• Data science builds models that predict\n• Data governance keeps it accurate, secure and compliant\nBrenda's workshops explain how they fit together and which career suits you."
  },
  {
    id: "location",
    label: "Where is Brenda based?",
    keys: ["where", "location", "based", "country", "city", "kenya", "remote", "online"],
    answer: "Brenda is based in Kenya and can deliver training in person or online."
  },
];

const GREETINGS = ["hi", "hello", "hey", "habari", "good morning", "good afternoon", "good evening", "sasa", "mambo"];
const THANKS = ["thanks", "thank you", "asante", "great", "cool", "ok", "okay"];

const STARTER_CHIPS = ["who", "services", "tools", "experience", "book"];

// ---- Matching ----
function normalize(s) {
  return " " + s.toLowerCase().replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim() + " ";
}

function findAnswer(text) {
  const t = normalize(text);
  if (GREETINGS.some(g => t.includes(" " + g + " ")) && t.split(" ").filter(Boolean).length <= 3) {
    return { text: "Hello! 👋 I'm Brenda's assistant. Ask me about Brenda's skills, experience or LARH Data Hub's training.", chips: STARTER_CHIPS };
  }
  if (THANKS.some(g => t.includes(" " + g + " ")) && t.split(" ").filter(Boolean).length <= 4) {
    return { text: "You're welcome! Anything else you'd like to know?", chips: ["book", "contact"] };
  }
  let best = null, bestScore = 0;
  for (const qa of QA) {
    let score = 0;
    for (const k of qa.keys) {
      const key = normalize(k).trim();
      if (t.includes(" " + key + " ")) score += key.includes(" ") ? 3 : 2;
      else if (key.length > 4 && t.includes(key.slice(0, key.length - 1))) score += 1; // loose match (e.g. "trainings")
    }
    if (score > bestScore) { bestScore = score; best = qa; }
  }
  if (best) {
    const ans = typeof best.answer === "function" ? best.answer() : best.answer;
    const related = QA.filter(q => q.id !== best.id).slice(0, 3).map(q => q.id);
    return { text: ans, chips: best.id === "book" || best.id === "hire" ? ["contact", "services"] : related };
  }
  return {
    text: `I'm not sure about that one. Try one of the questions below, or email Brenda at ${CONFIG.email}.`,
    chips: STARTER_CHIPS
  };
}

// ---- UI ----
const $ = id => document.getElementById(id);
const log = $("chat-log"), chips = $("chat-chips");

function addMsg(text, who) {
  const div = document.createElement("div");
  div.className = "msg " + who;
  div.textContent = text;
  log.appendChild(div);
  log.scrollTop = log.scrollHeight;
}

function showChips(ids) {
  chips.innerHTML = "";
  ids.forEach(id => {
    const qa = QA.find(q => q.id === id);
    if (!qa) return;
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = qa.label;
    b.onclick = () => ask(qa.label);
    chips.appendChild(b);
  });
}

function ask(text) {
  addMsg(text, "user");
  const res = findAnswer(text);
  setTimeout(() => { addMsg(res.text, "bot"); showChips(res.chips); }, 350);
}

let opened = false;
function openChat() {
  $("chat").classList.remove("hidden");
  if (!opened) {
    addMsg("Hi! 👋 I'm Brenda's assistant. What would you like to know?", "bot");
    showChips(STARTER_CHIPS);
    opened = true;
  }
  $("chat-input").focus();
}

$("chat-toggle").onclick = () => $("chat").classList.contains("hidden") ? openChat() : $("chat").classList.add("hidden");
$("chat-close").onclick = () => $("chat").classList.add("hidden");
$("chat-form").onsubmit = e => {
  e.preventDefault();
  const v = $("chat-input").value.trim();
  if (!v) return;
  $("chat-input").value = "";
  ask(v);
};

// ---- Page bits that use CONFIG ----
document.querySelectorAll(".email-link").forEach(a => { a.href = "mailto:" + CONFIG.email; if (a.textContent.trim() === "Email me") a.textContent = CONFIG.email; });
const li = $("linkedin-link"); if (li) li.href = CONFIG.linkedin;
$("year").textContent = new Date().getFullYear();

$("book-form").onsubmit = e => {
  e.preventDefault();
  const f = new FormData(e.target);
  const subject = `Booking request: ${f.get("topic")}`;
  const body = `Name: ${f.get("name")}\nOrganisation: ${f.get("org") || "-"}\nInterested in: ${f.get("topic")}\n\n${f.get("message")}`;
  window.location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
};
