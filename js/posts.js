// 以后发新文章，只需要把新文章加在数组最前面（第 1 位）
const BLOG_POSTS = [
  {
    title: "Bringing Home a Baby Parrot: The First Two Weeks Guide",
    category: "New Bird Care",
    url: "bringing-home-a-baby-parrot.html",
    image: "../images/bringing-home-baby-parrot-cover.jpeg",
    date: "2026-12-29"
  },
  {
    title: "Understanding Avian Fragility",
    category: "Health & Safety",
    url: "understanding-avian-fragility.html",
    image: "../images/avian-fragility-cover.jpg",
    date: "2026-12-28"
  },
  {
    title: "Male vs. Female Parrots",
    category: "Behavior & Care",
    url: "male-vs-female-parrots.html",
    image: "../images/male-vs-female-parrots-cover.jpeg",
    date: "2026-12-27"
  },
  {
    title: "Cuttlebone vs. Bird Grit",
    category: "Nutrition & Safety",
    url: "cuttlebone-vs-bird-grit.html",
    image: "../images/cuttlebone-vs-grit-cover.jpeg",
    date: "2026-12-26"
  },
  {
    title: "How to Tame a Parrot",
    category: "Taming & Training",
    url: "how-to-tame-a-parrot.html",
    image: "../images/tame-parrot-cover.jpg",
    date: "2026-12-20"
  },
  {
    title: "Why Do Baby Conures Bite?",
    category: "Handling & Training",
    url: "why-do-baby-conures-bite.html",
    image: "../images/conure-bite-cover.jpeg",
    date: "2026-12-18"
  },
  {
    title: "New Parrot Starter Kit Checklist",
    category: "Essential Picks",
    url: "new-parrot-starter-kit.html",
    image: "../images/starter-kit-cover.jpeg",
    date: "2026-12-15"
  },
  {
    title: "Bird Charcoal for Mild Stomach Upsets",
    category: "First Aid & Care",
    url: "bird-charcoal-for-stomach.html",
    image: "../images/bird-charcoal-cover.jpeg",
    date: "2026-12-10"
  },
  {
    title: "Hagen Tropican Pellet Size Guide",
    category: "Nutrition",
    url: "hagen-tropican-pellet-guide.html",
    image: "../images/tropican-cover.jpeg",
    date: "2026-12-05"
  }
];

// 自动渲染右侧栏 Recent Care Guides（自动排除当前正在看的那一篇，取最新的 4 篇）
document.addEventListener("DOMContentLoaded", function () {
  const container = document.getElementById("recent-guides-list");
  if (!container) return;

  const currentPage = window.location.pathname.split("/").pop();
  const recent = BLOG_POSTS
    .filter(p => p.url !== currentPage)
    .slice(0, 4);

  container.innerHTML = recent.map(post => `
    <a href="${post.url}" class="recent-item">
      <img src="${post.image}" alt="${post.title}" class="recent-thumb" />
      <div class="recent-info">
        <strong>${post.title}</strong>
        <span>${post.category}</span>
      </div>
    </a>
  `).join("");
});

