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
        text_size: "Text size",
        bhf_title: "Bloodhound's fang",
        bhf_desc: "Write your description, location, and stats for Bloodhound's Fang here...",
        bhf_upgrade: "How to upgrade the weapon",
        radahn_title: "Radahn's armor set",
        radahn_desc: "Write your description, location, and endurance needed to wear Radahn's armor set here...",
        talismans_title: "Talismans",
        tal_1_name: "Talisman 1",
        tal_1_desc: "Write description and where to get it...",
        tal_2_name: "Talisman 2",
        tal_2_desc: "Write description and where to get it...",
        tal_3_name: "Talisman 3",
        tal_3_desc: "Write description and where to get it...",
        tal_4_name: "Talisman 4",
        tal_4_desc: "Write description and where to get it...",
        physick_title: "Sacred Physick flask",
        seed_1_name: "Sacred seed 1",
        seed_1_desc: "Write description and where to get it...",
        seed_2_name: "Sacred seed 2",
        seed_2_desc: "Write description and where to get it...",
        img_weapon: "Image of the weapon",
        img_armor: "Image of the armor set",
        img_map: "Screenshot of the map",
        zones_page_title: "Zones",
        zones_intro_text: "Write a short explanation here of what this page covers (for example, the recommended order of zones for a beginner and where to go)...",
        zone_1_title: "Zone 1",
        zone_1_desc: "Write where to go, what to do here, and tips for this zone...",
        zone_2_title: "Zone 2",
        zone_2_desc: "Write where to go, what to do here, and tips for this zone...",
        somber_group_title: "Weapon Upgrades (Somber)",
        somber_intro_text: "Write how upgrading somber weapons works and where to do it here...",
        somber_1_title: "Somber Smithing Stone 1",
        somber_1_desc: "Write where to find Somber Smithing Stone 1...",
        somber_2_title: "Somber Smithing Stone 2",
        somber_2_desc: "Write where to find Somber Smithing Stone 2...",
        somber_3_title: "Somber Smithing Stone 3",
        somber_3_desc: "Write where to find Somber Smithing Stone 3...",
        somber_4_title: "Somber Smithing Stone 4",
        somber_4_desc: "Write where to find Somber Smithing Stone 4...",
        somber_5_title: "Somber Smithing Stone 5",
        somber_5_desc: "Write where to find Somber Smithing Stone 5...",
        somber_6_title: "Somber Smithing Stone 6",
        somber_6_desc: "Write where to find Somber Smithing Stone 6...",
        somber_7_title: "Somber Smithing Stone 7",
        somber_7_desc: "Write where to find Somber Smithing Stone 7...",
        somber_8_title: "Somber Smithing Stone 8",
        somber_8_desc: "Write where to find Somber Smithing Stone 8...",
        somber_9_title: "Somber Smithing Stone 9",
        somber_9_desc: "Write where to find Somber Smithing Stone 9...",
        somber_10_title: "Somber Ancient Dragon Smithing Stone",
        somber_10_desc: "Write where to find the Somber Ancient Dragon Smithing Stone...",
        spirit_group_title: "Spirit Ash Upgrades",
        spirit_intro_text: "Write how to unlock and access spirit ash summoning upgrades here...",
        glove_1_title: "Ghost Glovewort 1",
        glove_1_desc: "Write where to find Ghost Glovewort 1...",
        glove_2_title: "Ghost Glovewort 2",
        glove_2_desc: "Write where to find Ghost Glovewort 2...",
        glove_3_title: "Ghost Glovewort 3",
        glove_3_desc: "Write where to find Ghost Glovewort 3...",
        glove_4_title: "Ghost Glovewort 4",
        glove_4_desc: "Write where to find Ghost Glovewort 4...",
        glove_5_title: "Ghost Glovewort 5",
        glove_5_desc: "Write where to find Ghost Glovewort 5...",
        glove_6_title: "Ghost Glovewort 6",
        glove_6_desc: "Write where to find Ghost Glovewort 6...",
        glove_7_title: "Ghost Glovewort 7",
        glove_7_desc: "Write where to find Ghost Glovewort 7...",
        glove_8_title: "Ghost Glovewort 8",
        glove_8_desc: "Write where to find Ghost Glovewort 8...",
        glove_9_title: "Ghost Glovewort 9",
        glove_9_desc: "Write where to find Ghost Glovewort 9...",
        glove_10_title: "Great Ghost Glovewort",
        glove_10_desc: "Write where to find Great Ghost Glovewort...",
        imp_page_title: "Optional Improvements",
        imp_intro_text: "Write a short explanation here of what this page covers (optional boosts that make the game easier for beginners)...",
        imp_1_title: "Bloodflame Blade",
        imp_1_desc: "Write what to do, where to get Bloodflame Blade, and how to use it here...",
        imp_2_title: "Mimic Tear",
        imp_2_desc: "Write what to do, where to get Mimic Tear, and how to use it here...",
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
        text_size: "Taille du texte",
        bhf_title: "Croc de limier",
        bhf_desc: "Écrivez ici la description, l'emplacement et les stats du Croc de limier...",
        bhf_upgrade: "Comment améliorer l'arme",
        radahn_title: "Armure de Radahn",
        radahn_desc: "Écrivez ici la description, l'emplacement et l'endurance nécessaire pour porter l'armure de Radahn...",
        talismans_title: "Talismans",
        tal_1_name: "Talisman 1",
        tal_1_desc: "Écrivez la description et où le trouver...",
        tal_2_name: "Talisman 2",
        tal_2_desc: "Écrivez la description et où le trouver...",
        tal_3_name: "Talisman 3",
        tal_3_desc: "Écrivez la description et où le trouver...",
        tal_4_name: "Talisman 4",
        tal_4_desc: "Écrivez la description et où le trouver...",
        physick_title: "Fiole de salut miraculeux",
        seed_1_name: "Graine dorée 1",
        seed_1_desc: "Écrivez la description et où la trouver...",
        seed_2_name: "Graine dorée 2",
        seed_2_desc: "Écrivez la description et où la trouver...",
        img_weapon: "Image de l'arme",
        img_armor: "Image de l'armure",
        img_map: "Capture d'écran de la carte",
        zones_page_title: "Zones",
        zones_intro_text: "Écrivez ici une brève explication de ce que contient cette page (par exemple, l'ordre recommandé des zones pour débuter et où aller)...",
        zone_1_title: "Zone 1",
        zone_1_desc: "Écrivez où aller, quoi faire ici et des conseils pour cette zone...",
        zone_2_title: "Zone 2",
        zone_2_desc: "Écrivez où aller, quoi faire ici et des conseils pour cette zone...",
        somber_group_title: "Améliorations d'armes (Sombre)",
        somber_intro_text: "Écrivez ici comment fonctionne l'amélioration des armes sombres et où la faire...",
        somber_1_title: "Pierre de forge sombre 1",
        somber_1_desc: "Écrivez où trouver la Pierre de forge sombre 1...",
        somber_2_title: "Pierre de forge sombre 2",
        somber_2_desc: "Écrivez où trouver la Pierre de forge sombre 2...",
        somber_3_title: "Pierre de forge sombre 3",
        somber_3_desc: "Écrivez où trouver la Pierre de forge sombre 3...",
        somber_4_title: "Pierre de forge sombre 4",
        somber_4_desc: "Écrivez où trouver la Pierre de forge sombre 4...",
        somber_5_title: "Pierre de forge sombre 5",
        somber_5_desc: "Écrivez où trouver la Pierre de forge sombre 5...",
        somber_6_title: "Pierre de forge sombre 6",
        somber_6_desc: "Écrivez où trouver la Pierre de forge sombre 6...",
        somber_7_title: "Pierre de forge sombre 7",
        somber_7_desc: "Écrivez où trouver la Pierre de forge sombre 7...",
        somber_8_title: "Pierre de forge sombre 8",
        somber_8_desc: "Écrivez où trouver la Pierre de forge sombre 8...",
        somber_9_title: "Pierre de forge sombre 9",
        somber_9_desc: "Écrivez où trouver la Pierre de forge sombre 9...",
        somber_10_title: "Pierre de forge dragon ancien sombre",
        somber_10_desc: "Écrivez où trouver la Pierre de forge dragon ancien sombre...",
        spirit_group_title: "Améliorations de cendres d'esprit",
        spirit_intro_text: "Écrivez ici comment débloquer et accéder aux améliorations de cendres d'esprit...",
        glove_1_title: "Muguet mortuaire 1",
        glove_1_desc: "Écrivez où trouver le Muguet mortuaire 1...",
        glove_2_title: "Muguet mortuaire 2",
        glove_2_desc: "Écrivez où trouver le Muguet mortuaire 2...",
        glove_3_title: "Muguet mortuaire 3",
        glove_3_desc: "Écrivez où trouver le Muguet mortuaire 3...",
        glove_4_title: "Muguet mortuaire 4",
        glove_4_desc: "Écrivez où trouver le Muguet mortuaire 4...",
        glove_5_title: "Muguet mortuaire 5",
        glove_5_desc: "Écrivez où trouver le Muguet mortuaire 5...",
        glove_6_title: "Muguet mortuaire 6",
        glove_6_desc: "Écrivez où trouver le Muguet mortuaire 6...",
        glove_7_title: "Muguet mortuaire 7",
        glove_7_desc: "Écrivez où trouver le Muguet mortuaire 7...",
        glove_8_title: "Muguet mortuaire 8",
        glove_8_desc: "Écrivez où trouver le Muguet mortuaire 8...",
        glove_9_title: "Muguet mortuaire 9",
        glove_9_desc: "Écrivez où trouver le Muguet mortuaire 9...",
        glove_10_title: "Grand muguet mortuaire",
        glove_10_desc: "Écrivez où trouver le Grand muguet mortuaire...",
        imp_page_title: "Améliorations optionnelles",
        imp_intro_text: "Écrivez ici une brève explication de ce que contient cette page (des bonus optionnels pour faciliter le jeu aux débutants)...",
        imp_1_title: "Lame de flamme sanglante",
        imp_1_desc: "Écrivez ce qu'il faut faire, où obtenir Lame de flamme sanglante et comment l'utiliser ici...",
        imp_2_title: "Larme mimétique",
        imp_2_desc: "Écrivez ce qu'il faut faire, où obtenir la Larme mimétique et comment l'utiliser ici...",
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

// 3. Text Size Slider Event (Saved across pages with localStorage)
const fontSlider = document.getElementById("font-slider");
const fontPercentage = document.getElementById("font-percentage");

function applyFontSize(sizeValue) {
    const clampedSize = Math.min(150, Math.max(75, Number(sizeValue) || 100));
    if (fontSlider) {
        fontSlider.value = clampedSize;
    }
    if (fontPercentage) {
        fontPercentage.textContent = `${clampedSize}%`;
    }
    document.documentElement.style.fontSize = `${clampedSize}%`;
    localStorage.setItem("siteFontSize", String(clampedSize));
}

const savedFontSize = localStorage.getItem("siteFontSize") || "100";
applyFontSize(savedFontSize);

if (fontSlider) {
    fontSlider.addEventListener("input", () => {
        applyFontSize(fontSlider.value);
    });
}

// 4. Dark Mode Toggle Event (Saved across pages with localStorage)
const darkModeBtn = document.getElementById("dark-mode-toggle");

function applyDarkMode(isDark) {
    document.body.classList.toggle("dark-theme", isDark);
    if (darkModeBtn) {
        darkModeBtn.setAttribute("data-i18n", isDark ? "light_mode" : "dark_mode");
    }
    localStorage.setItem("siteDarkMode", isDark ? "enabled" : "disabled");
    updateLanguage(currentLang);
}

const savedDarkMode = localStorage.getItem("siteDarkMode") === "enabled";
applyDarkMode(savedDarkMode);

if (darkModeBtn) {
    darkModeBtn.addEventListener("click", () => {
        const isCurrentlyDark = document.body.classList.contains("dark-theme");
        applyDarkMode(!isCurrentlyDark);
    });
}

// Apply saved language on initial load
updateLanguage(currentLang);

