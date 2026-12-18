
/* =========================
   ELEMENTS
========================= */

const startButton = document.getElementById("start-button");
const backButton = document.getElementById("back-button");

const titleScreen = document.getElementById("title-screen");
const characterScreen = document.getElementById("character-screen");
const storyScreen = document.getElementById("story-screen");

const sceneImage = document.getElementById("scene-image");
const dialogueText = document.getElementById("dialogue-text");
const speakerName = document.getElementById("speaker-name");

const previousButton = document.getElementById("previous-button");
const nextButton = document.getElementById("next-button");

const bottleSelection = document.getElementById("bottle-selection");

const confirmationHints =
    document.getElementById("confirmation-hints");

/* =========================
   GAME VARIABLES
========================= */

let selectedCharacter = "";
let selectedBottle = "";
let currentStory = "intro";
let currentScene = 0;


/* =========================
   INTRODUCTION STORY
========================= */

const introScenes = [

    {
        image: "library.png",
        speaker: "You",
        text: "Another long day at Hunter College. I've been studying for hours, and I still have an exam tomorrow."
    },

    {
        image: "hungry.png",
        speaker: "You",
        text: "Ugh... I'm starting to get hungry. Maybe I should take a quick break."
    },

    {
        image: "walk.png",
        speaker: "You",
        text: "I wonder if there's anything nearby that I can grab before getting back to studying."
    },

    {
        image: "vending machine.png",
        speaker: "You",
        text: "Wait... has that vending machine always been there?"
    },

    {
        image: "images/shared/empty vending machine.png",
        shared: true,
        bottleChoice: true,
        speaker: "You",
        text: "That's strange... I've never seen these drinks before. Each one seems to promise something different. Which one should I choose?"
    }

];


/* =========================
   RED BOTTLE STORYLINE
   INSTANT KNOWLEDGE
========================= */

const redScenes = [

    {
        image: "pick red.png",
        speaker: "You",
        text: "Instant knowledge? Does that mean I could learn everything without having to study?",
        confirmation: true
    },

    {
        image: "red drink.png",
        speaker: "You",
        text: "I guess there's only one way to find out. Here goes nothing!"
    },

    {
        image: "red bottle.png",
        speaker: "You",
        text: "Wait... what just happened?! I feel different somehow."
    },

    {
        image: "locked in.png",
        speaker: "You",
        text: "Everything suddenly makes sense! Even the topics I couldn't understand earlier seem so easy now."
    },

    {
        image: "passed.png",
        speaker: "You",
        text: "An A+?! I can't believe it! That exam was easier than I expected."
    },

    {
        image: "ending 1.png",
        speaker: "Ending — Instant Knowledge",
        text: "You achieved the grades you always wanted, but knowledge gained through a shortcut isn't the same as knowledge earned through experience. Was it really worth it?",
        ending: true
    }
];


/* =========================
   GREEN BOTTLE STORYLINE
   LUCKY DAY
========================= */

const greenScenes = [

    {
        image: "pick green.png",
        speaker: "You",
        text: "A whole day of good luck? Maybe I won't even have to worry about tomorrow's exam!",
        confirmation: true
    },

    {
        image: "green drink.png",
        speaker: "You",
        text: "A little extra luck couldn't hurt, right?"
    },

    {
        image: "green bottle.png",
        speaker: "You",
        text: "I suddenly have a really good feeling about today!"
    },

    {
        image: "phone.png",
        speaker: "You",
        text: "My friends are inviting me to a party tonight. I should probably study, but I'm feeling pretty lucky..."
    },

    {
        image: "party.png",
        speaker: "You",
        text: "I'm having so much fun! I'll worry about the exam tomorrow."
    },

    {
        image: "stressed.png",
        speaker: "You",
        text: "Oh no... I barely studied for this exam. What happened to all that good luck?"
    },

    {
        image: "ending 3.png",
        speaker: "Ending — Lucky Day",
        text: "Luck can bring you opportunities, but it's what you do with them that determines the outcome.",
        ending: true
    }
];

/* =========================
   BLUE BOTTLE STORYLINE
   EXTRA TIME
========================= */

const blueScenes = [

    {
        image: "pick blue.png",
        speaker: "You",
        text: "Extra time? Maybe I can finally get everything done without feeling so overwhelmed.",
        confirmation: true
    },

    {
        image: "blue drink.png",
        speaker: "You",
        text: "There never seems to be enough hours in the day. Let's see if this actually works!"
    },

    {
        image: "blue bottle.png",
        speaker: "You",
        text: "Wait... is the clock moving slower? I actually have more time!"
    },

    {
        image: "eat.png",
        speaker: "You",
        text: "I can finally enjoy a proper meal without worrying about how much time I'm wasting."
    },

    {
        image: "study.png",
        speaker: "You",
        text: "Now that I'm not rushing, I can actually focus on understanding the material instead of just memorizing everything."
    },

    {
        image: "group study.png",
        speaker: "You",
        text: "Studying with my friends makes these difficult topics so much easier to understand."
    },

    {
        image: "teach.png",
        speaker: "You",
        text: "I didn't realize how much I've learned until I started explaining the material to someone else!"
    },

    {
        image: "rest.png",
        speaker: "You",
        text: "I'm finally prepared for tomorrow's exam, and I still have enough time to get a good night's sleep."
    },

    {
        image: "exam.png",
        speaker: "You",
        text: "I actually feel prepared for this exam. I'm glad I took the time to really understand everything."
    },

    {
        image: "ending 2.png",
        speaker: "Ending — Extra Time",
        text: "Having more time helped you find balance, but what truly made a difference was how you chose to spend it. Sometimes, it's not about having more time, but making better use of the time you already have.",
        ending: true
    }

];

/* =========================
   STORY COLLECTION
========================= */

const storylines = {

    intro: introScenes,
    red: redScenes,
    green: greenScenes,
    blue: blueScenes

};

/* =========================
   GET CURRENT STORYLINE
========================= */

function getCurrentScenes() {

    return storylines[currentStory] || introScenes;

}


/* =========================
   SCREEN NAVIGATION
========================= */

function showScreen(screen) {

    document.querySelectorAll(".screen").forEach(function (item) {

        item.classList.add("hidden");
        item.classList.remove("fade-in");

    });

    screen.classList.remove("hidden");
    screen.classList.add("fade-in");

}


/* =========================
   START AND BACK BUTTONS
========================= */

startButton.addEventListener("click", function () {

    showScreen(characterScreen);

});


backButton.addEventListener("click", function () {

    showScreen(titleScreen);

});


/* =========================
   CHARACTER SELECTION
========================= */

function selectCharacter(character) {

    selectedCharacter = character;
    selectedBottle = "";
    currentStory = "intro";
    currentScene = 0;

    showScreen(storyScreen);
    displayScene();

}

/* =========================
   BOTTLE SELECTION
========================= */

function selectBottle(color) {

    // Make sure the storyline exists

    if (!storylines[color]) {

        alert("This storyline is coming soon!");
        return;

    }

    selectedBottle = color;
    currentStory = color;
    currentScene = 0;

    // Start the selected storyline

    displayScene();

}


/* =========================
   DISPLAY STORY SCENE
========================= */

function displayScene() {

    const scenes = getCurrentScenes();
    const scene = scenes[currentScene];


    // Load the correct illustration

    if (scene.shared) {

        sceneImage.src = scene.image;

    } else {

    const folder = scene.ending
        ? "endings"
        : currentStory === "intro"
            ? "intro"
            : currentStory + " bottle";

        sceneImage.src =
            `images/${selectedCharacter}/${folder}/${selectedCharacter} ${scene.image}`;

    }


    // Show or hide clickable bottles

    if (scene.bottleChoice) {

        bottleSelection.classList.remove("hidden");
        nextButton.style.visibility = "hidden";

    } else {

        bottleSelection.classList.add("hidden");
        nextButton.style.visibility = "visible";

    }


    // Update dialogue

    speakerName.textContent = scene.speaker;
    dialogueText.textContent = scene.text;


    // Show or hide confirmation instructions

    if (confirmationHints) {

        if (scene.confirmation) {

            confirmationHints.classList.remove("hidden");

        } else {

            confirmationHints.classList.add("hidden");

        }

    }


    // Restart image fade animation

    sceneImage.classList.remove("scene-fade");

    void sceneImage.offsetWidth;

    sceneImage.classList.add("scene-fade");


    // Back button

    previousButton.disabled =
        currentStory === "intro" && currentScene === 0;


    // Next button and ending

    if (scene.ending) {

        nextButton.textContent = "Play Again ↻";
        nextButton.disabled = false;
        nextButton.classList.add("restart-button");

    } else {

        nextButton.textContent = "Next ▶";

        nextButton.disabled =
            currentScene === scenes.length - 1;

        nextButton.classList.remove("restart-button");

    }


    // Save progress automatically

    saveProgress();

}

/* =========================
   NEXT SCENE
========================= */

function nextScene() {

    const scenes = getCurrentScenes();
    const scene = scenes[currentScene];

    // Restart after reaching an ending

    if (scene.ending) {

        restartGame();
        return;

    }

    // Continue to the next scene

    if (currentScene < scenes.length - 1) {

        currentScene++;
        displayScene();

    }

}


/* =========================
   PREVIOUS SCENE
========================= */

function previousScene() {

    // Go back within the current storyline

    if (currentScene > 0) {

        currentScene--;
        displayScene();

    }

    // Return to bottle selection from
    // the first scene of a bottle storyline

    else if (currentStory !== "intro") {

        currentStory = "intro";
        selectedBottle = "";
        currentScene = introScenes.length - 1;

        displayScene();

    }

}


/* =========================
   RESTART GAME
========================= */

function restartGame() {

    selectedCharacter = "";
    selectedBottle = "";
    currentStory = "intro";
    currentScene = 0;

    clearProgress();

    bottleSelection.classList.add("hidden");

    showScreen(titleScreen);

}


/* =========================
   RETURN HOME
========================= */

function returnHome() {

    const restart = confirm(
        "Return to the title screen? Your progress will be lost."
    );

    if (restart) {

        restartGame();

    }

}


/* =========================
   SAVE GAME PROGRESS
========================= */

function saveProgress() {

    try {

        localStorage.setItem(
            "selectedCharacter", selectedCharacter
        );

        localStorage.setItem(
            "selectedBottle", selectedBottle
        );

        localStorage.setItem(
            "currentStory", currentStory
        );

        localStorage.setItem(
            "currentScene", currentScene
        );

    } catch (error) {

        console.warn("Unable to save progress:", error);

    }

}


/* =========================
   CLEAR SAVED PROGRESS
========================= */

function clearProgress() {

    try {

        localStorage.removeItem("selectedCharacter");
        localStorage.removeItem("selectedBottle");
        localStorage.removeItem("currentStory");
        localStorage.removeItem("currentScene");

    } catch (error) {

        console.warn("Unable to clear progress:", error);

    }

}


/* =========================
   LOAD SAVED PROGRESS
========================= */

window.addEventListener("load", function () {

    try {

        const savedCharacter =
            localStorage.getItem("selectedCharacter");

        const savedBottle =
            localStorage.getItem("selectedBottle");

        const savedStory =
            localStorage.getItem("currentStory");

        const savedScene =
            localStorage.getItem("currentScene");


        // Check for a valid saved character

        if (
            savedCharacter === "girl" ||
            savedCharacter === "boy"
        ) {

            selectedCharacter = savedCharacter;
            selectedBottle = savedBottle || "";


            // Restore the correct storyline

            currentStory = Object.prototype.hasOwnProperty.call(
                storylines, savedStory
            )
                ? savedStory
                : "intro";


            // Restore the correct scene

            currentScene = parseInt(savedScene, 10) || 0;

            const scenes = getCurrentScenes();

            currentScene = Math.max(
                0,
                Math.min(currentScene, scenes.length - 1)
            );


            // Resume the story

            showScreen(storyScreen);
            displayScene();

        }

    } catch (error) {

        console.warn("Unable to load saved progress:", error);

    }

});
