// Set a repo's status by adding one of these as a topic on GitHub.
// If a repo has more than one, the one furthest down this list wins.
const STATUSES = {
  "status-started":   { label: "Started",    colour: "#0969da" },
  "status-testing":   { label: "In testing", colour: "#9a6700" },
  "status-completed": { label: "Completed",  colour: "#1a7f37" },
  "status-finalised": { label: "Finalised",  colour: "#8250df" },
};

const BADGE_ID = "repo-status-badge";
let lastUrl = "";

function findStatus(doc) {
  const found = Object.keys(STATUSES).filter((topic) =>
    doc.querySelector(`a[href="/topics/${topic}" i]`)
  );
  return STATUSES[found.pop()] || null;
}

async function getStatus(owner, repo) {
  const home = `/${owner}/${repo}`;
  // On the repo's front page the topics are already there.
  if (location.pathname.replace(/\/$/, "") === home) {
    const status = findStatus(document);
    if (status) return status;
  }
  // Elsewhere (issues, code, etc.) read them from the front page.
  const res = await fetch(home, { headers: { Accept: "text/html" } });
  if (!res.ok) return null;
  return findStatus(new DOMParser().parseFromString(await res.text(), "text/html"));
}

async function update() {
  const url = location.pathname;
  lastUrl = url;
  document.getElementById(BADGE_ID)?.remove();

  const [owner, repo] = url.split("/").filter(Boolean);
  if (!owner || !repo) return;

  const status = await getStatus(owner, repo).catch(() => null);
  if (!status || url !== location.pathname) return;

  const badge = document.createElement("span");
  badge.id = BADGE_ID;
  badge.textContent = status.label;
  badge.style.backgroundColor = status.colour;

  document.getElementById(BADGE_ID)?.remove();
  const title = document.querySelector("#repo-title-component");
  if (title) {
    title.appendChild(badge);
  } else {
    badge.classList.add("floating");
    document.body.appendChild(badge);
  }
}

update();
// GitHub changes pages without a full reload, so watch for that.
document.addEventListener("turbo:load", update);
setInterval(() => {
  if (location.pathname !== lastUrl) update();
}, 1000);
