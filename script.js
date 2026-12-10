// 1. Dictionary for English and French translations
const translations = {
    en: {
        nav_home: "Home Page",
        nav_equipment: "Equipment",
        nav_zones: "Zones",
        nav_improvements: "Optional improvements",
        dark_mode: "Dark mode",
        light_mode: "Light mode",
        desc_title: "Description of the game",
        desc_text: "Elden Ring is an open-world RPG made by FromSoftware. It's a massive action-packed world that can be highly challenging to beginners. It's expected to struggle at the beginning and this site is made just for people like you! The goal is to help you with your journey through this giant world so you can experience the beauty of it, without being stuck on some hard boss.",
        subtitle: "Everything for beginners",
        q_equip: "You don't know what to use?",
        btn_equip: "Equipment",
        q_zones: "You're lost and you don't know where to go?",
        btn_zones: "Zones",
        q_boost: "You only want a little boost?",
        btn_boost: "Improvements",
        clickbait_title: "Do you want free runes?",
        clickbait_btn: "Click Here!!!",
        sources_title: "Sources",
        text_size: "Text size"
    },
    fr: {
        nav_home: "Page d'accueil",
        nav_equipment: "Équipement",
        nav_zones: "Zones",
        nav_improvements: "Améliorations optionnelles",
        dark_mode: "Mode sombre",
        light_mode: "Mode clair",
        desc_title: "Description du jeu",
        desc_text: "Elden Ring est un jeu de rôle (RPG) en monde ouvert développé par FromSoftware. Il s'agit d'un univers vaste et riche en action qui peut s'avérer particulièrement exigeant pour les débutants. Il est tout à fait normal de rencontrer des difficultés au début, et ce site a été conçu précisément pour vous ! Notre objectif est de vous accompagner tout au long de votre périple dans ce monde immense, afin que vous puissiez en apprécier toute la beauté sans rester bloqué face à un boss trop coriace.",
        subtitle: "Tout pour les débutants",
        q_equip: "Vous ne savez pas quoi utiliser ?",
        btn_equip: "Équipement",
        q_zones: "Vous êtes perdu et ne savez pas où aller ?",
        btn_zones: "Zones",
        q_boost: "Vous voulez juste un petit coup de pouce ?",
        btn_boost: "Améliorations",
        clickbait_title: "Voulez-vous des runes gratuites ?",
        clickbait_btn: "Cliquez Ici !!!",
        sources_title: "Sources",
        text_size: "Taille du texte"
    }
};

// Track current language (defaults to English)
let currentLang = localStorage.getItem("siteLang") || "en";

// Function to update all text elements on the page
function updateLanguage(lang) {
    const elements = document.querySelectorAll("[data-i18n]");
    elements.forEach(el => {
        const key = el.getAttribute("data-i18n");
        if (translations[lang] && translations[lang][key]) {
            el.textContent = translations[lang][key];
        }
    });
    document.documentElement.lang = lang;
    localStorage.setItem("siteLang", lang);
}

// 2. Language Toggle Button Event
const langBtn = document.getElementById("lang-toggle");
if (langBtn) {
    langBtn.addEventListener("click", () => {
        currentLang = currentLang === "en" ? "fr" : "en";
        updateLanguage(currentLang);
    });
}

// 3. Text Size Slider Event
const fontSlider = document.getElementById("font-slider");
const fontPercentage = document.getElementById("font-percentage");

if (fontSlider && fontPercentage) {
    fontSlider.addEventListener("input", () => {
        const sizeValue = fontSlider.value;
        fontPercentage.textContent = `${sizeValue}%`;
        // Scales the base font size of the whole page
        document.documentElement.style.fontSize = `${sizeValue}%`;
    });
}

// 4. Dark Mode Toggle Event
const darkModeBtn = document.getElementById("dark-mode-toggle");
if (darkModeBtn) {
    darkModeBtn.addEventListener("click", () => {
        document.body.classList.toggle("dark-theme");
        const isDark = document.body.classList.contains("dark-theme");
        
        // Update button text based on mode and current language
        darkModeBtn.setAttribute("data-i18n", isDark ? "light_mode" : "dark_mode");
        updateLanguage(currentLang);
    });
}

// Apply saved language on initial load
updateLanguage(currentLang);