
const links = Array.from(document.querySelectorAll("nav a"));
function updateIndex() {
  let active = links[0];
  for (const link of links) {
    if (document.querySelector(link.hash).getBoundingClientRect().top <= window.innerHeight * 0.35) active = link;
  }
  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) active = links[links.length - 1];
  for (const link of links) {
    if (link === active) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  }
}
window.addEventListener("scroll", updateIndex, { passive: true });
window.addEventListener("resize", updateIndex);
updateIndex();

const smokePlayer = document.querySelector("#smoke-player");
const smokeResult = document.querySelector("#smoke-result");
const styleButtons = document.querySelectorAll("#NST button[data-video]");

for (const button of styleButtons) {
  button.addEventListener("click", () => {
    smokeResult.hidden = false;

    if (smokePlayer.getAttribute("src") !== button.dataset.video) {
      smokePlayer.src = button.dataset.video;
    }

    smokePlayer.setAttribute("aria-label", button.getAttribute("aria-label"));

    for (const choice of styleButtons) {
      choice.setAttribute("aria-pressed", String(choice === button));
    }

    smokePlayer.play().catch(() => {
      // The visitor can also start playback with the player's controls.
    });
  });
}
