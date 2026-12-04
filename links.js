// The channel links also work without JavaScript.
// Update their destinations here; keep the visible addresses in index.html in sync.
const mathenticLinks = {
  youtube: "https://www.youtube.com/@mathentic",
  substack: "https://blog.mathentic.com",
  tiktok: "https://www.tiktok.com/@mathentic",
};

for (const [name, url] of Object.entries(mathenticLinks)) {
  let destination;
  try { destination = new URL(url); } catch { continue; }
  if (!["https:", "http:"].includes(destination.protocol)) continue;
  const link = document.querySelector(`a[data-destination="${name}"]`);
  if (link) link.href = destination.href;
}
