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
        sources_content: "Only in-game information, with assistance from Gemini to make the form of the site",
        text_size: "Text size",
        bhf_title: "Bloodhound's fang",
        bhf_desc: "The Bloodhound's fang is one of the most versatile weapons in the entire game. It has good strength and dexterity scaling, so you can put levels in each of those two stats and thus have more total levels for your damage at the end, than with other weapons. This weapon has native bleed scaling too, so you can put points into arcane if you prefer doing bleed damage. This weapon can be obtained after beating a Bloodhoun Knight in the Forlorn Hound Evergaol just southeast from where you start the game, so it's pretty early into the game. This weapon requires 18 strength and 17 dexterity to wield, so it's not that difficult to meet the requirements, and after you've done so, you've got yourself one of the best weapons in the game!",
        bhf_upgrade: "How to upgrade the weapon",
        radahn_title: "Radahn's armor set",
        radahn_desc: "Radahn's armor set is one of the best meadium-heavy sets in the game. It gives a really good defense, while not being absurdly heavy like some other armor sets. It can be purchased for a grand total of 36'000 runes at the Roundtable Hold, next to the two fingers, after you beat Starscourge Radahn in the southeast side of Caelid. The boss can be accessed after getting to the Altus Plateau through a portal at the start of the bridge connecting the castle to mainland Caelid.",
        talismans_title: "Talismans",
        tal_1_name: "Axe Talisman",
        tal_1_desc: "The Axe Talisman increases the potency of your charged attacks, so it's a really good mix with the Bloodhound's Fang since charged attacks are a really good option for it. It can be obtained in a cellar in the Mistwood Ruins, in the east of Limgrave, whose entrance is right under a big sleeping Runebear.",
        tal_2_name: "Green Turtle Talisman",
        tal_2_desc: "The Green Turtle Talisman increases the rate at which your stamina regenerates, so it's a much-needed talisman in almost any build. It can be obtained for one stonesword key in the cellar of the Summonwater Village at the north-east side of Limgrave.",
        tal_3_name: "Claw Talisman",
        tal_3_desc: "The Claw Talisman increases the potency of your jumping attacks, so it's also a good mix with the Bloodhound's Fang since jump attacks are also a good option. This talisman is found at the top of a tower in Stormveil Castle. You can get to it by going to the right after leaving the Rampart Tower site of grace and jumping onto a roof below, then just run across the roof and climb up the broken chimney, then follow the ledge until you get to a bigger platform with some enemies and a ladder. Up that ladder, there will be the claw talisman on the ground, just watch out for the enemies if you try climbing the ladder with them still around.",
        tal_4_name: "Warrior Jar Shard",
        tal_4_desc: "The Warrior Jar Shard increases the potency of your ashes of war, and since the Bloodhound's Fang has one of the best ashes of war in the entire game, it's a really good choice. It's obtained by killing the npc name Alexander, the warrior jar, who is located at the start of the game at the north side of Limgrave, just before a bridge, as shown in the picture.",
        physick_title: "Sacred Physick flask",
        seed_1_name: "Spiked Cracked Tear",
        seed_1_desc: "The Spiked Cracked Tear increases the potency of charged attacks for a time, and it's a really good pair with the Axe talisman, since both buffs stack. It's one of the first Sacred Tears you can find, right under the Minor Erdtree on the east side of Limgrave.",
        seed_2_name: "Opaline Bubbletear",
        seed_2_desc: "The Opaline Bubbletear greatly decreases the next instance of damage taken, so it's a really useful tear in bossfights, where bosses can output a big ammount of damage in just one hit. It's found under a Minor Erdtree at the very south of the map, in the Weeping Peninsula, but this time, it's guarded by an Erdtree Avatar, which is a really easy boss to beat.",
        img_weapon: "Image of the weapon",
        img_armor: "Image of the armor set",
        img_map: "Screenshot of the map",
        zones_page_title: "Zones",
        zones_intro_text: "This page will be just a progression guide through the zones of Elden Ring, it will follow only the most straight forward path to beat the game and won't include any additional content. Don't forget, you're still free to explore and do things on your own whenever you want, it's an open world game and i can't stop you from having fun. This page only exists if you're not sure where you should go next in your progression.",
        zone_1_title: "Limgrave",
        zone_1_desc: "Limgrave is the starting zone of the game, as you probbly already knew, so it has the most stuff to do in the beginning of the game. I put chest icons everywhere that has items that i suggest picking up for the build. I put a diamond on the castle on the south east, since there you'll find one half of an item that's necessaryfor progression later on. I marked with skulls all of the bossfights (necessary and the weapon) and finally i put little walking guys on the path of progression. You'll start off by heading north to the ruins, to get your horse then you'll go west towards the castle where you'll find two bossfights in total. The way through Stormveil Castle isn't all that complicated so i won't go into further detail on how to get through it.",
        zone_2_title: "Liurnia of the lakes",
        zone_2_desc: "Liurnia is the second zone of the game and is one of the prettiest ones too! The main objective of the zone is pretty obvious (The big Academy in the middle of the lake), the only problem is how to get in? Well, when you get to the gates you'll see a big blue seal, but you'll also find a map pieece on the floor showing where the key is located (skull icon to the west of the academy on my map). Be careful when you go to pick up the key since you'll have to either be really quiet and sneaky or be ready for some dragon-slaying, whichever is more of your style. After finishing the academy, you'll want to follow the road north (I didn't include it in the photo since the map would be too zoomed out to see anything) until you get to the base of a big elevator, where you'll come back really soon.",
        zone_3_title: "Caelid",
        zone_3_desc: "Caelid will probably be the shortest zone covered yet, since there aren't many necessary things in here but there's still some. You'll see the second diamond icon at the very west of the zone, at another castle, where you'll find the second half of the Dectus Medallion. You can use it right away on the big elevator at the end of Liurnia, to go into the Altus Plateau and activate a site of grace, after which the Radahn Festival will begin on the very south-east of Caelid. When you get to the bridge, you'll see a lit up portal with which you can interact to be teleported to the start of the festival, where you can follow the story to get to the bossfight.",
        zone_4_title: "Altus Plateau",
        zone_4_desc: "The Altus Plateau is another straightforward area. You start at the south-west and you make your way north east where you'll find your first bossfight on the plateau. After you beat this boss, you'll get access to Leyndell, the Royal Capital. In there, you'll be making your way towards the Erdtree in order to finally see what's at the entrance, but you'll have two bossfights on the way. Once you get there, you'll want to go back to the big street in the middle of the capital and go the other way from where you went the first time and after following the path and going up and down some elevators you'll get to the forbidden lands.",
        zone_5_title: "Mountaintops of the Giants",
        zone_5_desc: "After passing through the forbidden lands and going up yet another elevator, you'll get to the Mountaintops of the Giants. There you'll go north up to the big frozen lake and then you'll start heading south towards the big kiln, but you'll have the biggest boss in the game in your way.",
        zone_6_title: "Farum Azula",
        zone_6_desc: "After burning down the Erdtree (or at least setting it on fire), you'll wake up at the south side of Farum Azula. Your goal in this area is to go clockwise untill you get to the dragon altar, where you'll find the definitive worst bossfight in the game. After that you'll just go up the stairs and across the bridge for the best bossfight in the game.",
        zone_7_title: "Leyndell Ashen Capital",
        zone_7_desc: "Well, you've finally made it. The final area of the game! This shouldn't even need a guide, but i'll still make one for the sake of it. After unleashing the rune of death and burning down the rest of the Erdtree, you'll find yourself back in the Capital, but this time covered in Ash (I didn't burn it down in my game so that's why the map is the same as the normal capital). You'll have two bossfights in your way before you can finally enter the Erdtree and claim the Elden ring (Or do any of the other endings that you've worked towards during the rest of the game). Have fun being the Elden lord!",
        somber_group_title: "Weapon Upgrades (Somber)",
        somber_intro_text: "Write how upgrading somber weapons works and where to do it here...",
        spirit_group_title: "Spirit Ash Upgrades",
        spirit_intro_text: "Write how to unlock and access spirit ash summoning upgrades here...",
        imp_page_title: "Optional Improvements",
        imp_intro_text: "This page will contain two items that i find very useful to making the game much easier. Don't feel bad if you feel the need to get them and use them, since again, this is a very difficult game.",
        imp_1_title: "Bloodflame Blade",
        imp_1_desc: "Bloodflame Blade is an incatation that makes your weapon do bonus fire damage and, more importantly, apply more bleed build-up to enemies. It can be found in an incantation scarab (yellow scarab) just to the north of the Rose church, which is on the west side of Liurnia. You can purchase a Seal to cast it with at the roundtable for only 800 runes, and in total to be able to cast the incantation you'll need 12 faith and 10 arcane.",
        imp_2_title: "Mimic Tear",
        imp_2_desc: "The Mimic Tear is the best summon in the game. What it does is that it summons another you, so you can do a 2v1 against the boss. It can be found in Nokron which can be accessed after defeating Starscourge Radahn, through the big hole made in limgrave (indicated by a red banner on the map). After going down the hole and following the path, you'll fight a boss, which is the mimic tear. It'll copy your equipped items and fight you like that. After that, you can just follow the left wall across the bridge until you get to the next site of grace. Do a couple of jumps across the guardrails towards the big center building in which you'll be able to access the chest containing the Mimic Tear for two Stonesword keys (can be purchased at the Roundtable Hold)."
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
        sources_content: "Uniquement des informations issues du jeu, avec l'aide de Gemini pour concevoir la mise en forme du site",
        text_size: "Taille du texte",
        bhf_title: "Croc de limier",
        bhf_desc: "Le Croc de limier est l'une des armes les plus polyvalentes de tout le jeu. Il a de bons scalings en Force et en Dextérité, donc vous pouvez mettre des points dans chacune de ces deux stats pour avoir plus de niveaux totaux pour vos dégâts à la fin qu'avec d'autres armes. Cette arme a aussi un saignement de base, donc vous pouvez investir en Ésotérisme si vous préférez faire des dégâts de saignement. Vous pouvez l'obtenir en battant un Chevalier-limier dans la Geôle éternelle du limier esseulé, juste au sud-est de votre point de départ, donc assez tôt dans la partie. Il faut 18 en Force et 17 en Dextérité pour le manier, ce qui n'est pas trop dur à atteindre, et une fois que c'est fait, vous avez l'une des meilleures armes du jeu !",
        bhf_upgrade: "Comment améliorer l'arme",
        radahn_title: "Armure de Radahn",
        radahn_desc: "L'armure de Radahn est l'un des meilleurs sets mi-lourds du jeu. Elle donne une très bonne défense sans être absurdement lourde comme d'autres armures. Elle s'achète pour un total de 36 000 runes à la Table ronde, à côté des Deux Doigts, après avoir battu Radahn, fléau des astres au sud-est de Caelid. Vous pouvez accéder au boss après être allé sur le Plateau d'Altus via un portail au début du pont qui relie le château au reste de Caelid.",
        talismans_title: "Talismans",
        tal_1_name: "Talisman de la hache",
        tal_1_desc: "Le Talisman de la hache augmente la puissance de vos attaques chargées, donc il se marie super bien avec le Croc de limier puisque les attaques chargées sont une très bonne option avec lui. On peut le trouver dans une cave aux Ruines de bois brumeux, à l'est de Nécrolimbe, dont l'entrée est juste sous un gros Ours runique endormi.",
        tal_2_name: "Talisman de la tortue verte",
        tal_2_desc: "Le Talisman de la tortue verte augmente la vitesse de régénération de votre endurance, donc c'est un talisman indispensable dans presque n'importe quel build. Il s'obtient contre une clé-lame de pierre dans la cave du Village des invocations, au nord-est de Nécrolimbe.",
        tal_3_name: "Talisman de la griffe",
        tal_3_desc: "Le Talisman de la griffe augmente la puissance de vos attaques sautées, donc il va aussi très bien avec le Croc de limier puisque les attaques sautées sont également une bonne option. Ce talisman se trouve en haut d'une tour au Château de Voilorage. Pour y aller, partez à droite en sortant du lieu de grâce de la Tour des remparts et sautez sur un toit en contrebas, traversez le toit et grimpez sur la cheminée cassée, puis suivez le rebord jusqu'à une plateforme plus grande avec des ennemis et une échelle. En haut de cette échelle, le talisman de la griffe est par terre, faites juste attention aux ennemis si vous essayez d'y monter pendant qu'ils sont encore là.",
        tal_4_name: "Éclat de jarre guerrière",
        tal_4_desc: "L'Éclat de jarre guerrière augmente la puissance de vos cendres de guerre, et comme le Croc de limier possède l'une des meilleures cendres de guerre du jeu, c'est un très bon choix. On l'obtient en tuant le PNJ Alexander, la jarre guerrière, qui se trouve au début du jeu au nord de Nécrolimbe, juste avant un pont, comme sur l'image.",
        physick_title: "Fiole de salut miraculeux",
        seed_1_name: "Larme fissurée à pointes",
        seed_1_desc: "La Larme fissurée à pointes augmente la puissance des attaques chargées pendant un moment, et c'est un très bon duo avec le Talisman de la hache puisque les deux bonus se cumulent. C'est l'une des premières larmes que vous pouvez trouver, juste sous le Petit Arbre-Monde à l'est de Nécrolimbe.",
        seed_2_name: "Larme bulle d'opaline",
        seed_2_desc: "La Larme bulle d'opaline réduit fortement les prochains dégâts subis, donc c'est une larme super utile contre les boss, qui peuvent infliger énormément de dégâts en un seul coup. Elle se trouve sous un Petit Arbre-Monde tout au sud de la carte, dans la Péninsule larmoyante, mais cette fois elle est gardée par un Avatar de l'Arbre-Monde, qui est un boss vraiment facile à battre.",
        img_weapon: "Image de l'arme",
        img_armor: "Image de l'armure",
        img_map: "Capture d'écran de la carte",
        zones_page_title: "Zones",
        zones_intro_text: "Cette page est simplement un guide de progression à travers les zones d'Elden Ring : elle suit uniquement le chemin le plus direct pour finir le jeu et n'inclut pas le contenu annexe. N'oubliez pas que vous restez libre d'explorer et de faire ce que vous voulez quand vous le souhaitez, c'est un monde ouvert et je ne vais pas vous empêcher de vous amuser. Cette page n'est là que si vous ne savez pas où aller ensuite dans votre progression.",
        zone_1_title: "Nécrolimbe",
        zone_1_desc: "Nécrolimbe est la zone de départ du jeu, comme vous le savez sûrement déjà, donc c'est là qu'il y a le plus de choses à faire au début. J'ai mis des icônes de coffre partout où il y a des objets que je conseille de récupérer pour le build. J'ai mis un losange sur le château au sud-est, car vous y trouverez une moitié d'un objet nécessaire pour la suite. J'ai marqué d'un crâne tous les combats de boss (obligatoires et pour l'arme) et enfin j'ai mis des petits bonhommes qui marchent sur le chemin de progression. Vous commencerez par aller au nord vers les ruines pour avoir votre cheval, puis vous irez à l'ouest vers le château où vous trouverez deux boss au total. Le chemin dans le Château de Voilorage n'est pas si compliqué, donc je n'entrerai pas dans plus de détails pour le traverser.",
        zone_2_title: "Liurnia, pays des lacs",
        zone_2_desc: "Liurnia est la deuxième zone du jeu et l'une des plus belles aussi ! L'objectif principal de la zone est assez évident (la grande académie au milieu du lac), le seul problème c'est comment entrer ? Eh bien, en arrivant aux portes vous verrez un grand sceau bleu, mais vous trouverez aussi un bout de carte au sol montrant où se trouve la clé (icône de crâne à l'ouest de l'académie sur ma carte). Soyez prudent en allant chercher la clé, car il faudra soit être très discret, soit être prêt à affronter un dragon, selon votre style. Une fois l'académie terminée, suivez la route vers le nord (je ne l'ai pas incluse sur la photo car la carte serait trop dézoomée pour voir quoi que ce soit) jusqu'au pied d'un grand ascenseur, où vous reviendrez très vite.",
        zone_3_title: "Caelid",
        zone_3_desc: "Caelid sera sans doute la zone la plus courte couverte jusqu'ici, car il n'y a pas énormément de choses obligatoires, mais il y en a quand même. Vous verrez la deuxième icône en losange tout à l'ouest de la zone, dans un autre château, où se trouve la seconde moitié du Médaillon de Dectus. Vous pouvez l'utiliser tout de suite sur le grand ascenseur à la fin de Liurnia pour aller sur le Plateau d'Altus et activer un lieu de grâce, après quoi le Festival de Radahn commencera tout au sud-est de Caelid. En arrivant au pont, vous verrez un portail allumé avec lequel interagir pour être téléporté au début du festival, où vous pourrez suivre l'histoire jusqu'au boss.",
        zone_4_title: "Plateau d'Altus",
        zone_4_desc: "Le Plateau d'Altus est une autre zone assez directe. Vous commencez au sud-ouest et vous avancez vers le nord-est où vous trouverez votre premier boss sur le plateau. Après l'avoir battu, vous aurez accès à Leyndell, la capitale royale. Là-bas, vous avancerez vers l'Arbre-Monde pour voir enfin ce qu'il y a à l'entrée, avec deux boss sur votre route. Une fois arrivé, revenez vers la grande avenue au milieu de la capitale et prenez l'autre direction par rapport à votre premier passage ; après avoir suivi le chemin et pris quelques ascenseurs, vous arriverez aux Terres interdites.",
        zone_5_title: "Cimes des géants",
        zone_5_desc: "Après avoir traversé les Terres interdites et pris encore un ascenseur, vous arriverez aux Cimes des géants. Là-bas, allez au nord jusqu'au grand lac gelé, puis redescendez vers le sud en direction de la grande forge, mais vous aurez le plus grand boss du jeu sur votre chemin.",
        zone_6_title: "Farum Azula",
        zone_6_desc: "Après avoir brûlé l'Arbre-Monde (ou du moins mis le feu), vous vous réveillerez au sud de Farum Azula. Votre objectif dans cette zone est d'avancer dans le sens des aiguilles d'une montre jusqu'à l'autel du dragon, où se trouve sans doute le pire boss du jeu. Après ça, montez simplement les escaliers et traversez le pont pour le meilleur boss du jeu.",
        zone_7_title: "Leyndell, capitale des cendres",
        zone_7_desc: "Eh bien, vous y êtes enfin. La dernière zone du jeu ! Ça n'aurait même pas besoin d'un guide, mais j'en fais un quand même pour le principe. Après avoir libéré la rune de mort et brûlé le reste de l'Arbre-Monde, vous vous retrouverez de retour dans la capitale, mais cette fois couverte de cendres (je ne l'ai pas brûlée dans ma partie, c'est pour ça que la carte est la même que la capitale normale). Vous aurez deux boss sur votre chemin avant de pouvoir enfin entrer dans l'Arbre-Monde et revendiquer l'Anneau d'Elden (ou faire l'une des autres fins que vous avez préparées pendant le reste du jeu). Amusez-vous bien en tant que Seigneur d'Elden !",
        somber_group_title: "Améliorations d'armes (Sombre)",
        somber_intro_text: "Écrivez ici comment fonctionne l'amélioration des armes sombres et où la faire...",
        spirit_group_title: "Améliorations de cendres d'esprit",
        spirit_intro_text: "Écrivez ici comment débloquer et accéder aux améliorations de cendres d'esprit...",
        imp_page_title: "Améliorations optionnelles",
        imp_intro_text: "Cette page contient deux objets que je trouve très utiles pour rendre le jeu beaucoup plus facile. Ne vous sentez pas coupable si vous ressentez le besoin de les récupérer et de les utiliser, puisque comme je le disais, c'est un jeu très difficile.",
        imp_1_title: "Lame de flamme sanglante",
        imp_1_desc: "Lame de flamme sanglante est une incantation qui ajoute des dégâts de feu bonus à votre arme et, surtout, applique plus de saignement aux ennemis. Elle se trouve sur un scarabée d'incantation (un scarabée jaune) juste au nord de l'Église de la Rose, à l'ouest de Liurnia. Vous pouvez acheter un Sceau pour la lancer à la Table ronde pour seulement 800 runes, et au total il vous faudra 12 en Foi et 10 en Ésotérisme pour lancer l'incantation.",
        imp_2_title: "Larme mimétique",
        imp_2_desc: "La Larme mimétique est la meilleure invocation du jeu. Elle invoque un double de vous-même, pour faire du 2 contre 1 face au boss. Elle se trouve à Nokron, accessible après avoir battu Radahn, fléau des astres, par le grand cratère ouvert en Nécrolimbe (indiqué par une bannière rouge sur la carte). Après être descendu dans le cratère et avoir suivi le chemin, vous affronterez un boss, qui est la larme mimétique. Elle copiera votre équipement et se battra ainsi. Ensuite, longez simplement le mur de gauche en traversant le pont jusqu'au prochain lieu de grâce. Faites quelques sauts par-dessus les garde-corps vers le grand bâtiment central où vous pourrez ouvrir le coffre contenant la Larme mimétique contre deux clés-lame de pierre (qui s'achètent à la Table ronde)."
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