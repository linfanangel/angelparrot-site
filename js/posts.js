// 全站固定 5 个大类（以后发新文章只从这里选，不要再起新名字）
const BLOG_CATEGORIES = [
  "New Bird Care",
  "Health & First Aid",
  "Nutrition",
  "Behavior & Training",
  "Gear & Supplies"
];

// 以后发新文章，只需要把新文章加在数组最前面（第 1 位）
const BLOG_POSTS = [
  {
    title: "Bringing Home a Baby Parrot: The First Two Weeks Guide",
    category: "New Bird Care",
    url: "bringing-home-a-baby-parrot.html",
    image: "../images/bringing-home-baby-parrot-cover.jpeg",
    date: "2026-12-29",
    excerpt: "What to expect during the first 14 days with your new baby parrot, from settling in to feeding and bonding.",
    tags: ["new bird", "baby parrot", "first week", "first two weeks", "settling in", "新鸟准备", "幼鸟", "到家"]
  },
  {
    title: "Understanding Avian Fragility",
    category: "Health & First Aid",
    url: "understanding-avian-fragility.html",
    image: "../images/avian-fragility-cover.jpg",
    date: "2026-12-28",
    excerpt: "Why pet birds hide illness and the everyday household hazards every parrot owner should avoid.",
    tags: ["health", "safety", "illness", "sick bird", "hazards", "健康", "安全", "生病"]
  },
  {
    title: "Male vs. Female Parrots",
    category: "Behavior & Training",
    url: "male-vs-female-parrots.html",
    image: "../images/male-vs-female-parrots-cover.jpeg",
    date: "2026-12-27",
    excerpt: "Differences in personality, bonding, vocalization, and egg-laying habits between male and female parrots.",
    tags: ["male", "female", "gender", "sexing", "behavior", "personality", "公母", "性别", "性格"]
  },
  {
    title: "Cuttlebone vs. Bird Grit",
    category: "Nutrition",
    url: "cuttlebone-vs-bird-grit.html",
    image: "../images/cuttlebone-vs-grit-cover.jpeg",
    date: "2026-12-26",
    excerpt: "Do parrots need grit or cuttlebone? Learn which calcium sources are safe and how to support breeding birds.",
    tags: ["cuttlebone", "grit", "calcium", "shell", "nutrition", "egg binding", "墨鱼骨", "保健砂", "贝壳", "补钙"]
  },
  {
    title: "How to Tame a Parrot",
    category: "Behavior & Training",
    url: "how-to-tame-a-parrot.html",
    image: "../images/tame-parrot-cover.jpg",
    date: "2026-12-20",
    excerpt: "Step-by-step trust building tips to help a shy or hand-fed parrot step up and bond with you.",
    tags: ["tame", "taming", "training", "step up", "trust", "bond", "驯服", "上手", "训练"]
  },
  {
    title: "Why Do Baby Conures Bite?",
    category: "Behavior & Training",
    url: "why-do-baby-conures-bite.html",
    image: "../images/conure-bite-cover.jpeg",
    date: "2026-12-18",
    excerpt: "Understand why young conures nip or bite and how to gently redirect the behavior without breaking trust.",
    tags: ["bite", "biting", "nipping", "conure", "baby conure", "training", "咬人", "小太阳", "纠正"]
  },
  {
    title: "New Parrot Starter Kit Checklist",
    category: "Gear & Supplies",
    url: "new-parrot-starter-kit.html",
    image: "../images/starter-kit-cover.jpeg",
    date: "2026-12-15",
    excerpt: "The essential cage, perches, bowls, toys, and food checklist before bringing your parrot home.",
    tags: ["starter kit", "checklist", "cage", "supplies", "toys", "perches", "essential", "新鸟准备", "清单", "笼子", "用品"]
  },
  {
    title: "Bird Charcoal for Mild Stomach Upsets",
    category: "Health & First Aid",
    url: "bird-charcoal-for-stomach.html",
    image: "../images/bird-charcoal-cover.jpeg",
    date: "2026-12-10",
    excerpt: "When and how avian charcoal is used as supportive care for mild digestive issues.",
    tags: ["charcoal", "stomach", "diarrhea", "droppings", "first aid", "digestive", "拉稀", "肠胃", "急救", "活性炭"]
  },
  {
    title: "Hagen Tropican Pellet Size Guide",
    category: "Nutrition",
    url: "hagen-tropican-pellet-guide.html",
    image: "../images/tropican-cover.jpeg",
    date: "2026-12-05",
    excerpt: "Compare Hagen Tropican granule sizes to pick the right daily pellet for budgies, conures, and Quakers.",
    tags: ["pellet", "hagen", "tropican", "food", "diet", "size guide", "颗粒粮", "滋养丸", "饮食"]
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
