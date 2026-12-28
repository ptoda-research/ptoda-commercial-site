const plans = {
  search: "Search your name variants, usernames, public profiles and image results. Record the source, date and whether the result is accurate, outdated or misleading.",
  breach: "Use an email-based breach checker from a reputable provider. Treat a match as evidence of a known breach, not proof that every dark-web source has been searched.",
  accounts: "Review active sessions, recovery email addresses, forwarding rules, linked apps and MFA. Change reused passwords through the account provider, not through PTODA.",
  identity: "Compare usernames, avatars, biographies, domains and contact points. Mark connections as confirmed, possible or likely false matches.",
  impersonation: "Search for fake profiles, cloned identity signals and synthetic media. Preserve evidence, but do not make definitive attribution from an automated result alone.",
  safety: "Check public addresses, geotags, routines and event imagery. Treat exact locations as sensitive and escalate stalking or immediate safety concerns to specialist support."
};

const form = document.querySelector("#check-form");
const panel = document.querySelector("#plan-panel");

form?.addEventListener("submit", (event) => {
  event.preventDefault();
  const selected = [...form.querySelectorAll("input[name=area]:checked")].map((input) => input.value);
  if (!selected.length) {
    panel.innerHTML = `<p class="eyebrow">Your next step</p><h3>Select one or more areas</h3><p>Choose the areas you want to review before generating an action plan.</p>`;
    return;
  }
  panel.innerHTML = `<p class="eyebrow">Your action plan</p><h3>${selected.length} area${selected.length === 1 ? "" : "s"} selected</h3><ul>${selected.map((key) => `<li>${plans[key]}</li>`).join("")}</ul>`;
});
