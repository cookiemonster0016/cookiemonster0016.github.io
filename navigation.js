const video = document.querySelector("video");
function showVideoStill() {
  video.hidden = true;
  document.querySelector("#gpu-still").hidden = false;
}
video.addEventListener("error", showVideoStill);
if (video.error) showVideoStill();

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
