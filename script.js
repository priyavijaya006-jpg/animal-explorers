// =================================
// ANIMAL WORLD DATABASE
// =================================

const animals = [

{
name:"Lion",
emoji:"🦁",
category:"Wild",
food:"Carnivore",
diet:"Meat",
habitat:"African savannas and grasslands",
lifespan:"Around 10–14 years in the wild",
scientific:"Panthera leo",
fact:"Lions are social cats that live in groups called prides.",
sound:"Roar",
image:"https://images.unsplash.com/photo-1546182990-dffeafbe841d?w=600"
},

{
name:"Elephant",
emoji:"🐘",
category:"Wild",
food:"Herbivore",
diet:"Grass, leaves and bark",
habitat:"Forests and grasslands",
lifespan:"Often around 60–70 years",
scientific:"Loxodonta africana",
fact:"Elephants use their trunks to smell, breathe and pick up objects.",
sound:"Trumpet",
image:"https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?w=600"
},

{
name:"Tiger",
emoji:"🐯",
category:"Wild",
food:"Carnivore",
diet:"Meat",
habitat:"Forests and grasslands",
lifespan:"Around 10–15 years in the wild",
scientific:"Panthera tigris",
fact:"Every tiger has a unique stripe pattern.",
sound:"Growl",
image:"https://images.unsplash.com/photo-1561731216-c3a4d99437d5?w=600"
},

{
name:"Dog",
emoji:"🐶",
category:"Domestic",
food:"Omnivore",
diet:"Balanced dog food",
habitat:"Homes and human settlements",
lifespan:"Around 10–13 years",
scientific:"Canis lupus familiaris",
fact:"Dogs have a very strong sense of smell.",
sound:"Bark",
image:"https://images.unsplash.com/photo-1552053831-71594a27632d?w=600"
},

{
name:"Cat",
emoji:"🐱",
category:"Domestic",
food:"Carnivore",
diet:"Animal-based food",
habitat:"Homes and human settlements",
lifespan:"Often 12–18 years",
scientific:"Felis catus",
fact:"Cats use their whiskers to sense nearby surroundings.",
sound:"Meow",
image:"https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=600"
},

{
name:"Cow",
emoji:"🐄",
category:"Domestic",
food:"Herbivore",
diet:"Grass and hay",
habitat:"Farms and grasslands",
lifespan:"Around 15–20 years",
scientific:"Bos taurus",
fact:"Cows have a complex digestive system with four stomach compartments.",
sound:"Moo",
image:"https://images.unsplash.com/photo-1516467508483-a7212febe31a?w=600"
},

{
name:"Parrot",
emoji:"🦜",
category:"Bird",
food:"Omnivore",
diet:"Seeds, fruits and nuts",
habitat:"Tropical forests",
lifespan:"Varies greatly by species",
scientific:"Psittaciformes",
fact:"Some parrots can imitate sounds and human speech.",
sound:"Squawk",
image:"https://images.unsplash.com/photo-1552728089-57bdde30beb3?w=600"
},

{
name:"Peacock",
emoji:"🦚",
category:"Bird",
food:"Omnivore",
diet:"Seeds, insects and plants",
habitat:"Forests and open woodland",
lifespan:"Varies by species",
scientific:"Pavo cristatus",
fact:"Male peafowl display colourful tail feathers during courtship.",
sound:"Call",
image:"https://images.unsplash.com/photo-1598439210625-5067c578f3f6?w=600"
},

{
name:"Eagle",
emoji:"🦅",
category:"Bird",
food:"Carnivore",
diet:"Fish and small animals",
habitat:"Mountains, forests and wetlands",
lifespan:"Varies by species",
scientific:"Accipitridae",
fact:"Eagles are powerful birds of prey.",
sound:"Screech",
image:"https://images.unsplash.com/photo-1611689342806-0863700ce1e4?w=600"
},

{
name:"Dolphin",
emoji:"🐬",
category:"Sea",
food:"Carnivore",
diet:"Fish and squid",
habitat:"Oceans and coastal waters",
lifespan:"Varies by species",
scientific:"Delphinidae",
fact:"Dolphins use echolocation to find objects underwater.",
sound:"Clicks and whistles",
image:"https://images.unsplash.com/photo-1570481662006-a3a1374699e8?w=600"
},

{
name:"Shark",
emoji:"🦈",
category:"Sea",
food:"Carnivore",
diet:"Varies by species",
habitat:"Marine environments",
lifespan:"Varies greatly by species",
scientific:"Selachimorpha",
fact:"Sharks have existed for hundreds of millions of years.",
sound:"Silent",
image:"https://images.unsplash.com/photo-1560275619-4662e36fa65c?w=600"
},

{
name:"Turtle",
emoji:"🐢",
category:"Reptile",
food:"Varies by species",
diet:"Plants and/or small animals",
habitat:"Land, freshwater and oceans",
lifespan:"Varies by species",
scientific:"Testudines",
fact:"Turtles have protective shells that are part of their skeleton.",
sound:"No typical vocal sound",
image:"https://images.unsplash.com/photo-1437622368342-7a3d73a34c8f?w=600"
}

];


// =================================
// DISPLAY ANIMALS
// =================================

const animalContainer =
document.getElementById("animalContainer");

function displayAnimals(list, target = animalContainer) {

target.innerHTML = "";

if(list.length === 0) {

target.innerHTML = "<p>No animals found.</p>";
return;

}

list.forEach(animal => {

const card = document.createElement("div");

card.className = "animal-card";

const isFavorite =
getFavorites().includes(animal.name);

card.innerHTML = `

<img src="${animal.image}"
alt="${animal.name}"
loading="lazy"
onerror="this.style.display='none'">

<div class="animal-info">

<h3>${animal.emoji} ${animal.name}</h3>

<p><b>Category:</b> ${animal.category}</p>

<p><b>Food:</b> ${animal.food}</p>

<p><b>Habitat:</b> ${animal.habitat}</p>

<div class="card-actions">

<button class="small-btn details-btn">
View Details
</button>

<button class="small-btn favorite-btn">
${isFavorite ? "❤️ Saved" : "♡ Favourite"}
</button>

</div>

</div>

`;

card.querySelector(".details-btn")
.addEventListener("click", () => showDetails(animal));

card.querySelector(".favorite-btn")
.addEventListener("click", () => toggleFavorite(animal.name));

target.appendChild(card);

});

}


// =================================
// SEARCH AND FILTER
// =================================

let currentCategory = "All";

document.querySelectorAll(".filter").forEach(button => {

button.addEventListener("click", () => {

document.querySelectorAll(".filter")
.forEach(btn => btn.classList.remove("active"));

button.classList.add("active");

currentCategory = button.dataset.category;

applyFilters();

});

});

document.getElementById("searchInput")
.addEventListener("input", applyFilters);


function applyFilters() {

const search = document.getElementById("searchInput")
.value.toLowerCase().trim();

const filtered = animals.filter(animal => {

const matchesCategory =
currentCategory === "All" ||
animal.category === currentCategory;

const matchesSearch =
animal.name.toLowerCase().includes(search);

return matchesCategory && matchesSearch;

});

displayAnimals(filtered);

}


// =================================
// ANIMAL DETAILS
// =================================

const modal = document.getElementById("animalModal");

function showDetails(animal) {

document.getElementById("modalDetails").innerHTML = `

<h2>${animal.emoji} ${animal.name}</h2>

<img src="${animal.image}" alt="${animal.name}">

<p><b>Scientific Name:</b> ${animal.scientific}</p>

<p><b>Category:</b> ${animal.category}</p>

<p><b>Diet:</b> ${animal.diet}</p>

<p><b>Habitat:</b> ${animal.habitat}</p>

<p><b>Lifespan:</b> ${animal.lifespan}</p>

<p><b>Interesting Fact:</b> ${animal.fact}</p>

`;

modal.classList.add("show");

}

function closeModal() {
modal.classList.remove("show");
}

document.getElementById("closeModal")
.addEventListener("click", closeModal);

modal.addEventListener("click", event => {

if(event.target === modal) {
closeModal();
}

});

document.addEventListener("keydown", event => {

if(event.key === "Escape") {
closeModal();
}

});


// =================================
// THEME SETTINGS
// =================================

const themeSelect = document.getElementById("themeSelect");

const savedTheme = localStorage.getItem("animalTheme");

if(["jungle", "ocean", "sunset", "light"].includes(savedTheme)) {

document.body.dataset.theme = savedTheme;
themeSelect.value = savedTheme;

}

themeSelect.addEventListener("change", () => {

const theme = themeSelect.value;

document.body.dataset.theme = theme;

localStorage.setItem("animalTheme", theme);

});


// =================================
// FAVOURITE ANIMALS
// =================================

function getFavorites() {

try {

const saved = JSON.parse(
localStorage.getItem("animalFavorites") || "[]"
);

return Array.isArray(saved) ? saved : [];

} catch {

return [];

}

}


function toggleFavorite(name) {

let favorites = getFavorites();

if(favorites.includes(name)) {

favorites = favorites.filter(item => item !== name);

} else {

favorites.push(name);

}

localStorage.setItem(
"animalFavorites",
JSON.stringify(favorites)
);

displayAnimals(getFilteredAnimals());

displayFavorites();

}


function getFilteredAnimals() {

const search = document.getElementById("searchInput")
.value.toLowerCase().trim();

return animals.filter(animal => {

return (currentCategory === "All" ||
animal.category === currentCategory) &&
animal.name.toLowerCase().includes(search);

});

}


function displayFavorites() {

const favorites = getFavorites();

const list = animals.filter(animal =>
favorites.includes(animal.name)
);

displayAnimals(
list,
document.getElementById("favoriteContainer")
);

}

displayFavorites();


// =================================
// ANIMAL SOUND DEMO
// =================================

const soundContainer =
document.getElementById("soundContainer");

const soundAnimals = [
["Lion", "🦁", "Roar! Roar!"],
["Dog", "🐶", "Woof! Woof!"],
["Cat", "🐱", "Meow! Meow!"],
["Cow", "🐄", "Moo! Moo!"],
["Elephant", "🐘", "Trumpet!"],
["Parrot", "🦜", "Squawk!"],
["Peacock", "🦚", "May-awe!"],
["Tiger", "🐯", "Growl!"]
];


soundAnimals.forEach(item => {

const card = document.createElement("div");

card.className = "sound-card";

card.innerHTML = `

<div class="emoji">${item[1]}</div>

<h3>${item[0]}</h3>

<button class="small-btn">🔊 Play Demo</button>

`;

card.querySelector("button").addEventListener("click", () => {

if(!("speechSynthesis" in window)) {

alert("Speech is not supported in this browser.");
return;

}

const speech = new SpeechSynthesisUtterance(item[2]);

speech.rate = 0.8;

window.speechSynthesis.cancel();

window.speechSynthesis.speak(speech);

});

soundContainer.appendChild(card);

});


// =================================
// RANDOM ANIMAL
// =================================

document.getElementById("randomBtn")
.addEventListener("click", () => {

const animal =
animals[Math.floor(Math.random() * animals.length)];

document.getElementById("randomResult").innerHTML = `

${animal.emoji} ${animal.name}

<br>

<small>${animal.fact}</small>

<br><br>

<button class="small-btn" id="randomDetails">
Learn More
</button>

`;

document.getElementById("randomDetails")
.addEventListener("click", () => showDetails(animal));

});


// =================================
// ANIMAL COMPARISON
// =================================

const animalOne = document.getElementById("animalOne");

const animalTwo = document.getElementById("animalTwo");


animals.forEach(animal => {

const option1 = new Option(
animal.name,
animal.name
);

const option2 = new Option(
animal.name,
animal.name
);

animalOne.add(option1);

animalTwo.add(option2);

});

animalTwo.selectedIndex = 1;


document.getElementById("compareBtn")
.addEventListener("click", () => {

const first = animals.find(a => a.name === animalOne.value);

const second = animals.find(a => a.name === animalTwo.value);

const result = document.getElementById("compareResult");

if(first.name === second.name) {

result.textContent = "Please select two different animals.";
return;

}

result.innerHTML = `

<h3>${first.emoji} ${first.name} VS ${second.emoji} ${second.name}</h3>

<p><b>Scientific Name:</b> ${first.scientific} / ${second.scientific}</p>

<p><b>Category:</b> ${first.category} / ${second.category}</p>

<p><b>Diet:</b> ${first.diet} / ${second.diet}</p>

<p><b>Habitat:</b> ${first.habitat} / ${second.habitat}</p>

`;

});


// =================================
// QUIZ QUESTIONS
// =================================

const questions = [

{
q:"Which is the largest living land animal?",
options:["Lion","Elephant","Tiger","Horse"],
answer:"Elephant"
},

{
q:"Which animal is known for its black and white stripes?",
options:["Tiger","Zebra","Lion","Deer"],
answer:"Zebra"
},

{
q:"Which animal uses echolocation?",
options:["Dolphin","Cow","Horse","Peacock"],
answer:"Dolphin"
},

{
q:"What is the scientific name of a domestic cat?",
options:["Panthera leo","Felis catus","Canis lupus","Bos taurus"],
answer:"Felis catus"
},

{
q:"Which animal is a bird?",
options:["Shark","Dolphin","Peacock","Turtle"],
answer:"Peacock"
},

{
q:"What do pandas mainly eat?",
options:["Fish","Bamboo","Meat","Insects"],
answer:"Bamboo"
},

{
q:"Which animal has a protective shell?",
options:["Tiger","Turtle","Eagle","Dog"],
answer:"Turtle"
},

{
q:"What is a group of lions called?",
options:["Pack","Herd","Pride","Flock"],
answer:"Pride"
},

{
q:"Which is a marine mammal?",
options:["Shark","Dolphin","Octopus","Crab"],
answer:"Dolphin"
},

{
q:"Which animal is known for its long neck?",
options:["Giraffe","Lion","Wolf","Rabbit"],
answer:"Giraffe"
}

];


let questionIndex = 0;

let quizScore = 0;

let answered = false;


function loadQuestion() {

answered = false;

const current = questions[questionIndex];

document.getElementById("questionNumber").textContent =
`Question ${questionIndex + 1} / ${questions.length}`;

document.getElementById("question").textContent = current.q;

document.getElementById("quizFeedback").textContent = "";

document.getElementById("nextBtn").disabled = true;

document.getElementById("nextBtn").textContent =
questionIndex === questions.length - 1
? "Show Final Score"
: "Next Question →";

const optionsContainer = document.getElementById("options");

optionsContainer.innerHTML = "";

current.options.forEach(option => {

const button = document.createElement("button");

button.className = "option-btn";

button.textContent = option;

button.addEventListener("click", () => checkAnswer(option));

optionsContainer.appendChild(button);

});

}


function checkAnswer(selected) {

if(answered) return;

answered = true;

const correct = questions[questionIndex].answer;

const buttons = document.querySelectorAll(".option-btn");

buttons.forEach(button => {

button.disabled = true;

if(button.textContent === correct) {

button.classList.add("correct");

}

else if(button.textContent === selected) {

button.classList.add("wrong");

}

});


if(selected === correct) {

quizScore++;

document.getElementById("quizFeedback").textContent =
"🎉 Correct Answer! Well Done!";

} else {

document.getElementById("quizFeedback").textContent =
`❌ Correct Answer: ${correct}`;

}

document.getElementById("nextBtn").disabled = false;

document.getElementById("score").textContent =
`Score: ${quizScore}`;

}


document.getElementById("nextBtn")
.addEventListener("click", () => {

if(!answered) return;

questionIndex++;

if(questionIndex < questions.length) {

loadQuestion();

} else {

document.getElementById("question").textContent =
"🎉 Quiz Completed!";

document.getElementById("questionNumber").textContent =
"Your Final Result";

document.getElementById("options").innerHTML = "";

document.getElementById("quizFeedback").textContent =
`You scored ${quizScore} out of ${questions.length}!`;

document.getElementById("nextBtn").textContent =
"Play Again";

document.getElementById("nextBtn").disabled = false;

document.getElementById("nextBtn").onclick = restartQuiz;

}

});


function restartQuiz() {

questionIndex = 0;

quizScore = 0;

document.getElementById("score").textContent = "";

document.getElementById("nextBtn").onclick = null;

loadQuestion();

}


// =================================
// ANIMAL FACTS
// =================================

const facts = [

{
title:"Elephant Memory",
text:"Elephants have excellent memories and can recognise familiar individuals."
},

{
title:"Dolphin Communication",
text:"Dolphins communicate using clicks, whistles and body movements."
},

{
title:"Tiger Stripes",
text:"Every tiger has a unique stripe pattern."
},

{
title:"Parrot Intelligence",
text:"Some parrot species can learn to imitate sounds and human speech."
},

{
title:"Turtle Shell",
text:"A turtle's shell is part of its skeleton and is connected to its bones."
},

{
title:"Lion Families",
text:"Lions are social cats that often live in groups called prides."
},

{
title:"Butterfly Taste",
text:"Butterflies have taste receptors on their feet."
}

];


let factIndex = 0;


function showFact() {

const fact = facts[factIndex];

document.getElementById("factTitle").textContent =
fact.title;

document.getElementById("factText").textContent =
fact.text;

}

document.getElementById("newFactBtn")
.addEventListener("click", () => {

factIndex = (factIndex + 1) % facts.length;

showFact();

});


// =================================
// INITIALIZE PROJECT
// =================================

displayAnimals(animals);

loadQuestion();

showFact();