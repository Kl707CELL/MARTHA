//Make this unique, not a reading game, k?



// Play button
const playBtn = document.getElementById("playBtn");
const menu = document.getElementById("Menu");
const panel1 = document.getElementById("panel1");

// Text for panel 1
const text = "Hello, Mom and Dad. As you can see, I'm dead right above this note. Try to ignore me for the time being okay? I've loved you both from the start, that has never changed. You both have done so much for me, in return, I'm disposing myself. You've done a lot for me, but you never really wanted me in this house, so I guess I'm giving back right? I love you so much. Goodbye, Mom and Dad.";
const output = document.getElementById("typewriter");

// Start when Play is clicked
playBtn.addEventListener("click", function() {

    
    menu.style.display = "none";

    panel1.style.display = "block";

    
    output.textContent = "";

    let index = 0;

    function typeText() {

        if (index < text.length) {

            output.textContent += text[index];

            index++;

            setTimeout(typeText, 50);
        }
    }

    
    typeText();

});



// Panel continue idk
const panel1Btn = document.getElementById("panel1Btn")
const panel2 = document.getElementById("panel2")

panel1Btn.addEventListener("click", () => {
    panel1.style.display = "none";
    panel2.style.display = "block";
})


// Scan button

const scanBtn = document.getElementById("scanBtn")
const scanned = document.getElementById("scanned")

scanBtn.addEventListener("click", () => {
    scanned.style.display = "block"
    scanBtn.textContent = "S C A N N E D"
})

const panel2Btn = document.getElementById("panel2Btn")
const panel3 = document.getElementById("panel3")

panel2Btn.addEventListener("click", () => {
    panel2.style.display = "none";
    panel3.style.display = "block"
})

const panel4 = document.getElementById("panel4")
const panel3Btn = document.getElementById("panel3Btn")
panel3Btn.addEventListener("click", () => {
    panel3.style.display = "none"
    panel4.style.display = "block"
})

const personalRecordsBtn = document.getElementById("personalRecordsBtn")
const personalRecordsT = document.getElementById("personalRecordsT")

personalRecordsBtn.addEventListener("click", () => {
    personalRecordsT.style.display = "block";
})

const messageHistoryBtn = document.getElementById("messageHistoryBtn")
const messageHistoryT = document.getElementById("messageHistoryT")

messageHistoryBtn.addEventListener("click", () => {
    messageHistoryT.style.display = "block";
})

const systemBtn = document.getElementById("systemBtn")
const systemT = document.getElementById("systemT")

systemBtn.addEventListener("click", () => {
    systemT.style.display = "block"
})



















// Options button
const optionsBtn = document.getElementById("optionsBtn");
const optionsPanel = document.getElementById("optionsPanel");

optionsBtn.addEventListener("click", function() {
    menu.style.display = "none";
    optionsPanel.style.display = "block"
});

// Options back button
const backBtn = document.getElementById("backBtn");
backBtn.addEventListener("click", function() {
    optionsPanel.style.display = "none";
    menu.style.display = "block";
})