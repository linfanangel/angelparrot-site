// js/blog-layout.js
document.addEventListener("DOMContentLoaded", function () {
  // 统一配置你的 3 个社交媒体链接
  const SOCIAL = {
    youtube: "https://www.youtube.com/channel/UCb2SHsa0Vk9zvF60u0O_GKw",
    facebook: "https://www.facebook.com/profile.php?id=61551575477055",
    tiktok: "https://www.tiktok.com/@angelparrot_aviary"
  };

  // 干净清晰的官方 SVG 图标
  const ICONS = {
    youtube: `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>`,
    facebook: `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>`,
    tiktok: `<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/></svg>`
  };

  // 1. 顶部公告栏 + 导航栏（与 js/layout.js 完全一致）
  const headerSlot = document.getElementById("site-header-slot");
  if (headerSlot) {
    headerSlot.innerHTML = `
      <div class="announcement-bar">
        <a href="../tools/cage-size-calculator.html">‹ &nbsp; New Care Guides: Pellet Sizing, Safe Cages &amp; First-Aid Tips → &nbsp; ›</a>
      </div>
      <header class="site-header">
        <div class="container header-inner" style="display: flex; align-items: center; justify-content: space-between;">
          <div style="display: flex; align-items: center; gap: 28px;">
            <a href="../index.html" class="brand">
              <img src="../images/logo.png" alt="Angel Parrot Logo" class="brand-logo" />
            </a>
            <ul class="nav-links" style="margin: 0;">
              <li><a href="../index.html">Home</a></li>
              <li><a href="../available.html">Available Birds</a></li>
              <li><a href="index.html" class="active">Blog</a></li>
              <li class="dropdown">
                <a href="../tools/safe-food-checker.html">Free Tools ▾</a>
                <ul class="dropdown-menu">
                  <li><a href="../tools/safe-food-checker.html">Safe Food Checker</a></li>
                  <li><a href="../tools/cage-size-calculator.html">Cage Size Calculator</a></li>
                </ul>
              </li>
              <li><a href="../about.html">About</a></li>
            </ul>
          </div>

          <div style="display: flex; align-items: center; gap: 16px;">
            <a href="${SOCIAL.youtube}" target="_blank" rel="noopener" title="YouTube" style="color: #1e4620; opacity: 0.78; display: inline-flex; align-items: center; text-decoration: none;">${ICONS.youtube}</a>
            <a href="${SOCIAL.facebook}" target="_blank" rel="noopener" title="Facebook" style="color: #1e4620; opacity: 0.78; display: inline-flex; align-items: center; text-decoration: none;">${ICONS.facebook}</a>
            <a href="${SOCIAL.tiktok}" target="_blank" rel="noopener" title="TikTok" style="color: #1e4620; opacity: 0.78; display: inline-flex; align-items: center; text-decoration: none;">${ICONS.tiktok}</a>
          </div>
        </div>
      </header>
    `;
  }

  // 2. 右侧边栏
  const sidebarSlot = document.getElementById("blog-sidebar-slot");
  if (sidebarSlot) {
    sidebarSlot.innerHTML = `
      <div class="sidebar-box sidebar-box-tools">
        <h3>Free Aviary Tools</h3>
        <p>Not sure what's safe to eat or what cage size to buy? Check in seconds:</p>
        <a href="../tools/safe-food-checker.html" class="sidebar-btn">Safe Food Checker →</a>
        <a href="../tools/cage-size-calculator.html" class="sidebar-btn">Cage Size Calculator →</a>
      </div>

      <div class="sidebar-box">
        <h3>Recent Care Guides</h3>
        <div id="recent-guides-list"></div>
      </div>

      <div class="sidebar-box sidebar-box-picks">
        <h3>Breeder's Essential Picks</h3>
        <p>Cages, organic pellets, natural perches &amp; breathable travel carriers tested in our Abbotsford aviary.</p>
        <a href="new-parrot-starter-kit.html" class="sidebar-amazon-btn">View Starter Kit Checklist →</a>
      </div>
    `;
  }

  // 3. 文章底部 Share 分享栏
  const shareSlot = document.getElementById("blog-share-slot");
  if (shareSlot) {
    shareSlot.innerHTML = `
      <div style="margin: 36px 0 8px; padding-top: 22px; border-top: 1px solid #e2e8f0; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 12px;">
        <span style="font-size: 14px; color: #64748b;">Found this guide helpful? Share it with a fellow bird lover.</span>
        <button id="shareBtn" style="background-color: #1e4620; color: #ffffff; border: none; border-radius: 999px; padding: 9px 20px; font-size: 13px; font-weight: 600; cursor: pointer; display: inline-flex; align-items: center; gap: 7px;">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>
          <span>Share This Guide</span>
        </button>
      </div>
    `;

    const shareBtn = document.getElementById("shareBtn");
    const shareText = shareBtn.querySelector("span");

    function showCopied() {
      const orig = shareText.textContent;
      shareText.textContent = "Link Copied!";
      setTimeout(() => { shareText.textContent = orig; }, 2000);
    }

    shareBtn.addEventListener("click", function () {
      const url = window.location.href;
      const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

      if (isMobile && navigator.share) {
        navigator.share({ title: document.title, url: url }).catch(() => {});
      } else if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(showCopied).catch(() => fallbackCopy(url));
      } else {
        fallbackCopy(url);
      }
    });

    function fallbackCopy(text) {
      const input = document.createElement("input");
      input.value = text;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
      showCopied();
    }
  }

  // 4. 底部页脚 + 三个完全等宽等高对齐的官方彩色按钮
  const footerSlot = document.getElementById("site-footer-slot");
  if (footerSlot) {
    const btnBase = "width: 126px; height: 36px; padding: 0; margin: 0; line-height: 1; justify-content: center; align-items: center; box-sizing: border-box; color: #ffffff; text-decoration: none; font-size: 13px; font-weight: 600; border-radius: 999px; display: flex; gap: 7px;";
    footerSlot.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div style="display: flex; justify-content: center; align-items: center; gap: 14px; margin-bottom: 16px; flex-wrap: wrap;">
            <a href="${SOCIAL.youtube}" target="_blank" rel="noopener" style="background: #FF0000; ${btnBase}">
              ${ICONS.youtube}<span>YouTube</span>
            </a>
            <a href="${SOCIAL.facebook}" target="_blank" rel="noopener" style="background: #1877F2; ${btnBase}">
              ${ICONS.facebook}<span>Facebook</span>
            </a>
            <a href="${SOCIAL.tiktok}" target="_blank" rel="noopener" style="background: #000000; ${btnBase}">
              ${ICONS.tiktok}<span>TikTok</span>
            </a>
          </div>
          <p>&copy; 2026 Angel Parrot Aviary · Abbotsford, BC, Canada</p>
          <p class="footer-disclosure">
            Transparency note: As an Amazon Associate, Angel Parrot Aviary earns from qualifying purchases at no extra cost to you.
          </p>
        </div>
      </footer>
    `;
  }
});
