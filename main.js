document.addEventListener("DOMContentLoaded", () => {
  
  // --- 🌍 Traduction multilingue ---
  const selectLangue = document.getElementById("selectLangue");
  
  const translations = {
    english: {
      bio: "Hello World 🌍\nI'm Alan, a fan of tech, code, space, and anime. If you are too, just like, follow, or drop a star — you know the vibes.",
      skills: [
        "🧠 Skills",
        "💻 Frontend: HTML, CSS, JavaScript",
        "⚙️ Backend: Node.js (learning)",
        "🧩 Tools: Git, GitHub, Termux",
        "📝 Prompt Engineer 🎯"
      ],
      interests: [
        "🎯 Interests",
        "🌌 Space exploration & futuristic tech",
        "👾 Anime & storytelling",
        "🧑🏽‍💻 Open-source projects",
        "📱 Mobile app development"
      ],
      focus: [
        "💡 Current Focus",
        "Building my tech journey step by step — learning, creating, and sharing knowledge with the world 🌍💻"
      ],
      copyright: "© 2025 Licences Alan Muapul. All rights reserved."
    },
    french: {
      bio: "Salut tout le monde 🌍\nJe suis Alan, passionné de technologie, de code, d’espace et d’anime. Si toi aussi, like, suis ou lâche une étoile — tu connais le mood.",
      skills: [
        "🧠 Compétences",
        "💻 Frontend : HTML, CSS, JavaScript",
        "⚙️ Backend : Node.js (en apprentissage)",
        "🧩 Outils : Git, GitHub, Termux",
        "📝 Prompt Engineer 🎯"
      ],
      interests: [
        "🎯 Centres d’intérêt",
        "🌌 Exploration spatiale & technologies futuristes",
        "👾 Anime & narration",
        "🧑🏽‍💻 Projets open-source",
        "📱 Développement mobile"
      ],
      focus: [
        "💡 Objectif actuel",
        "Construire mon parcours tech étape par étape — apprendre, créer et partager mes connaissances avec le monde 🌍💻"
      ],
      copyright: "© 2025 Licences Alan Muapul. Tous droits réservés."
    },
    lingala: {
      bio: "Mbote 🌍\nNazali Alan, mutu ya tech, code, espace mpe anime. Soki yo mpe olingaka yango, like, landa to pesa étoile — boye tozali ndenge moko.",
      skills: [
        "🧠 Makoki",
        "💻 Liboso : HTML, CSS, JavaScript",
        "⚙️ Backend : Node.js (nazali koyekola)",
        "🧩 Bisaleli : Git, GitHub, Termux",
        "📝 Prompt Engineer 🎯"
      ],
      interests: [
        "🎯 Makambo na ngai ya moke",
        "🌌 Kosolola na nzela ya espace & makambo ya sika",
        "👾 Anime & masolo",
        "🧑🏽‍💻 Projets open-source",
        "📱 Bokeli ya application mobile"
      ],
      focus: [
        "💡 Makambo nazali kosala sikoyo",
        "Nazali kotonga mobembo na ngai ya tech mokomoko — koyekola, kosala mpe kokabola boyebi na mokili 🌍💻"
      ],
      copyright: "© 2025 Licences Alan Muapul. Makoki nyonso ezwi."
    }
  };
  
  function updateContent(lang) {
    const t = translations[lang];
    
    // Bio
    document.querySelector(".bio").innerHTML = t.bio.replace(/\n/g, "<br>");
    
    // Skills
    const skillsP = document.querySelectorAll(".skills p");
    t.skills.forEach((text, i) => {
      if (skillsP[i]) skillsP[i].textContent = text;
    });
    
    // Interests
    const interestsP = document.querySelectorAll(".interests p");
    t.interests.forEach((text, i) => {
      if (interestsP[i]) interestsP[i].textContent = text;
    });
    
    // Focus
    const focusP = document.querySelectorAll(".focus p");
    t.focus.forEach((text, i) => {
      if (focusP[i]) focusP[i].textContent = text;
    });
    
    // Copyright
    document.getElementById("copyright").innerHTML = t.copyright;
  }
  
  // Initial content
  updateContent(selectLangue.value);
  
  // Change language
  selectLangue.addEventListener("change", () => {
    updateContent(selectLangue.value);
  });
  
  // --- ⬇️ Scroll pour cacher/afficher le sélecteur ---
  let lastScrollY = window.scrollY;
  window.addEventListener('scroll', () => {
    if (window.scrollY > lastScrollY) {
      selectLangue.classList.add('hidden');
    } else {
      selectLangue.classList.remove('hidden');
    }
    lastScrollY = window.scrollY;
  });
  
});