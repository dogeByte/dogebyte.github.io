/* Use the username endpoint so changing the GitHub avatar needs no site deploy. */
(() => {
  "use strict";
  if (document.querySelector(".site-branding")) return;

  const branding = document.createElement("div");
  branding.className = "site-branding";
  const link = document.createElement("a");
  link.className = "site-branding__avatar";
  link.href = "https://github.com/dogeByte";
  link.setAttribute("aria-label", "访问 dogeByte 的 GitHub 主页");
  link.title = "dogeByte · GitHub";

  const avatar = document.createElement("img");
  avatar.alt = "dogeByte 的 GitHub 头像";
  avatar.width = 48;
  avatar.height = 48;
  avatar.decoding = "async";
  avatar.referrerPolicy = "no-referrer";

  // Refresh long-open pages too, without API tokens or GitHub API rate limits.
  const refreshInterval = 5 * 60 * 1000;
  const refreshAvatar = () => {
    const url = new URL("https://github.com/dogeByte.png");
    url.searchParams.set("size", "96");
    url.searchParams.set("v", Math.floor(Date.now() / refreshInterval));
    if (avatar.src !== url.href) avatar.src = url.href;
  };
  refreshAvatar();
  link.append(avatar);
  branding.append(link);
  document.body.prepend(branding);

  window.addEventListener("pageshow", refreshAvatar);
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) refreshAvatar();
  });
  window.setInterval(() => {
    if (!document.hidden) refreshAvatar();
  }, refreshInterval);
})();
