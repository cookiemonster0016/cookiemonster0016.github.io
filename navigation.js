const links = Array.from(document.querySelectorAll("aside nav a[href^='#']"));

function markActive(activeLink) {
  for (const link of links) {
    if (link === activeLink) {
      link.setAttribute("aria-current", "location");
    } else {
      link.removeAttribute("aria-current");
    }
  }
}

function updateIndex() {
  let active = links[0];

  for (const link of links) {
    const section = document.getElementById(link.hash.slice(1));
    if (!section) continue;

    const top = section.getBoundingClientRect().top;
    const margin = parseFloat(getComputedStyle(section).scrollMarginTop) || 0;

    if (top <= margin + 2) active = link;
  }

  markActive(active);
}

// Keep the clicked link highlighted until the visitor scrolls manually.
let clickedLink = links.find(link => link.hash === window.location.hash);

for (const link of links) {
  link.addEventListener("click", () => {
    clickedLink = link;
    markActive(link);
  });
}

function resumeScrollTracking() {
  clickedLink = null;
}

window.addEventListener("wheel", resumeScrollTracking, { passive: true });
window.addEventListener("touchmove", resumeScrollTracking, { passive: true });
window.addEventListener("pointerdown", resumeScrollTracking);
window.addEventListener("keydown", event => {
  if (["ArrowDown", "ArrowUp", "PageDown", "PageUp", "Home", "End", " "]
      .includes(event.key)) {
    resumeScrollTracking();
  }
});

window.addEventListener("scroll", () => {
  if (!clickedLink) updateIndex();
}, { passive: true });

window.addEventListener("hashchange", () => {
  clickedLink = links.find(link => link.hash === window.location.hash);
  if (clickedLink) markActive(clickedLink);
  else updateIndex();
});

if (clickedLink) markActive(clickedLink);
else updateIndex();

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
