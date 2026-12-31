// Google Analytics 4 (GA4) 全站统计
(function() {
  const gaId = "G-NX9ZMQ524T";
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${gaId}`;
  document.head.appendChild(script);

  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  window.gtag = gtag;
  gtag("js", new Date());
  gtag("config", gaId);
})();

(function () {
    const path = window.location.pathname.replace(/\\/g, '/');
    const isSubdir = path.includes('/blog/') || path.includes('/tools/');
    const prefix = isSubdir ? '../' : '';
  
    // 自动判断当前高亮菜单
    const isHome = !isSubdir && (path.endsWith('/index.html') || path.endsWith('/'));
    const isAvailable = path.endsWith('/available.html');
    const isAbout = path.endsWith('/about.html');
    const isBlog = path.includes('/blog/');
    const isTools = path.includes('/tools/');
  
    // 1. 渲染顶部公告栏 + 导航栏
    const headerPlaceholder = document.getElementById('site-header');
    if (headerPlaceholder) {
      headerPlaceholder.innerHTML = `
        <div class="announcement-bar">
          <a href="${prefix}tools/cage-size-calculator.html">‹ &nbsp; New Care Guides: Pellet Sizing, Safe Cages &amp; First-Aid Tips → &nbsp; ›</a>
        </div>
        <header class="site-header">
          <div class="container header-inner">
            <div style="display: flex; align-items: center; gap: 28px;">
              <a href="${prefix}index.html" class="brand">
                <img src="${prefix}images/logo.png" alt="Angel Parrot Logo" class="brand-logo" />
              </a>
              <ul class="nav-links">
                <li><a href="${prefix}index.html" class="${isHome ? 'active' : ''}">Home</a></li>
                <li><a href="${prefix}available.html" class="${isAvailable ? 'active' : ''}">Available Birds</a></li>
                <li><a href="${prefix}blog/index.html" class="${isBlog ? 'active' : ''}">Blog</a></li>
                <li class="dropdown">
                  <a href="${prefix}tools/safe-food-checker.html" class="${isTools ? 'active' : ''}">Free Tools ▾</a>
                  <ul class="dropdown-menu">
                    <li><a href="${prefix}tools/safe-food-checker.html">Safe Food Checker</a></li>
                    <li><a href="${prefix}tools/cage-size-calculator.html">Cage Size Calculator</a></li>
                  </ul>
                </li>
                <li><a href="${prefix}about.html" class="${isAbout ? 'active' : ''}">About</a></li>
              </ul>
            </div>
  
            <div style="display: flex; align-items: center; gap: 16px;">
              <a href="https://www.youtube.com/@Angel_Parrot/" target="_blank" rel="noopener" title="YouTube" style="color: #1e4620; opacity: 0.78; display: inline-flex; align-items: center; text-decoration: none;">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
              </a>
              <a href="https://www.facebook.com/angelparrotaviary/" target="_blank" rel="noopener" title="Facebook" style="color: #1e4620; opacity: 0.78; display: inline-flex; align-items: center; text-decoration: none;">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
              </a>
              <a href="https://www.tiktok.com/@angelparrot_aviary" target="_blank" rel="noopener" title="TikTok" style="color: #1e4620; opacity: 0.78; display: inline-flex; align-items: center; text-decoration: none;">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/></svg>
              </a>
            </div>
          </div>
        </header>
      `;
    }
  
    // 2. 渲染页脚
    const footerPlaceholder = document.getElementById('site-footer');
    if (footerPlaceholder) {
      footerPlaceholder.innerHTML = `
        <footer class="site-footer">
          <div class="container">
            <p style="margin: 0 0 8px; font-size: 13px;">
              <a href="https://www.kijiji.ca/o-profile/1022425305/listings/1" target="_blank" rel="noopener" style="color: inherit; text-decoration: underline;">Kijiji</a> · 
              <a href="https://www.youtube.com/@Angel_Parrot/" target="_blank" rel="noopener" style="color: inherit; text-decoration: underline;">YouTube</a> · 
              <a href="https://www.facebook.com/angelparrotaviary/" target="_blank" rel="noopener" style="color: inherit; text-decoration: underline;">Facebook</a> · 
              <a href="https://www.tiktok.com/@angelparrot_aviary" target="_blank" rel="noopener" style="color: inherit; text-decoration: underline;">TikTok</a>
            </p>
            <p style="margin: 0 0 6px; font-size: 14px;">&copy; 2026 Angel Parrot Aviary · Abbotsford, BC, Canada</p>
            <p style="margin: 0; font-size: 12px; opacity: 0.8;">
              Transparency note: As an Amazon Associate, Angel Parrot Aviary earns from qualifying purchases at no extra cost to you.
            </p>
          </div>
        </footer>
      `;
    }
  })();
