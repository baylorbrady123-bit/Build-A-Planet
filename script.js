// ===============================
// Planet Builder - Part 1
// ===============================

// Planet Elements
const planet = document.getElementById("planet");
const ring = document.getElementById("ring");
const moonContainer = document.getElementById("moonContainer");
const clouds = document.getElementById("clouds");
const sunGlow = document.getElementById("sunGlow");

// Inputs
const planetName = document.getElementById("planetName");
const planetColor = document.getElementById("planetColor");
const planetSize = document.getElementById("planetSize");
const water = document.getElementById("water");
const vegetation = document.getElementById("vegetation");
const mountains = document.getElementById("mountains");
const atmosphere = document.getElementById("atmosphere");
const temperature = document.getElementById("temperature");
const moons = document.getElementById("moons");
const rings = document.getElementById("rings");
const starType = document.getElementById("starType");
const life = document.getElementById("life");

// Report
const reportName = document.getElementById("reportName");
const reportGravity = document.getElementById("reportGravity");
const reportTemp = document.getElementById("reportTemp");
const reportAtmosphere = document.getElementById("reportAtmosphere");
const reportLife = document.getElementById("reportLife");
const reportMoons = document.getElementById("reportMoons");
const reportStar = document.getElementById("reportStar");
const reportHabitability = document.getElementById("reportHabitability");
const description = document.getElementById("description");

// Buttons
const randomPlanet = document.getElementById("randomPlanet");
const resetPlanet = document.getElementById("resetPlanet");

// ===============================
// Update Planet
// ===============================

function updatePlanet() {

    // Size
    planet.style.width = planetSize.value + "px";
    planet.style.height = planetSize.value + "px";

    // Surface texture
    planet.style.background = generatePlanetSurface(
        planetColor.value,
        Number(water.value),
        Number(vegetation.value),
        Number(mountains.value),
        Number(temperature.value)
    );

    // Ring
    ring.style.display =
        rings.value === "Yes" ? "block" : "none";

    // Planet glow
    planet.style.boxShadow =
        `0 0 ${40 + atmosphere.value / 2}px ${planetColor.value}`;

    // Clouds and atmosphere
    const cloudOpacity = 0.2 + Number(atmosphere.value) / 150;
    clouds.style.opacity = cloudOpacity;
    const cloudDuration = Math.max(8, 22 - Number(atmosphere.value) / 4);
    clouds.style.animationDuration = `${cloudDuration}s`;
    clouds.style.background = generateCloudPattern(Number(water.value), Number(vegetation.value));

    // Moon orbit area scales with planet size
    const orbitSize = Number(planetSize.value) * 2.1;
    moonContainer.style.width = `${orbitSize}px`;
    moonContainer.style.height = `${orbitSize}px`;

    // Sun glow based on star type
    sunGlow.style.background = generateSunGlow(starType.value);

    createMoons();

    updateReport();

}

// ===============================
// Create Moons
// ===============================

function createMoons(){

    moonContainer.innerHTML = "";

    let amount = Number(moons.value);

    for(let i=0;i<amount;i++){

        let moon = document.createElement("div");

        moon.className = "moon";

        moon.style.width =
            (18+Math.random()*14)+"px";

        moon.style.height =
            moon.style.width;

        const orbitRadius = 100 + i * 40;
        const angle = Math.random() * Math.PI * 2;

        moon.style.top = `calc(50% + ${Math.sin(angle) * orbitRadius}px)`;
        moon.style.left = `calc(50% + ${Math.cos(angle) * orbitRadius}px)`;
        moon.style.animationDelay = `${-Math.random() * 8}s`;
        moon.style.animationDuration = `${18 + i * 3}s`;

        moonContainer.appendChild(moon);

    }

}

function generatePlanetSurface(color, waterAmount, vegetationAmount, mountainsAmount, temperatureAmount) {
    const tempShift = Math.max(-20, Math.min(20, (temperatureAmount - 20) / 4));
    const landHue = Math.max(70, Math.min(140, 140 - tempShift));
    const landSat = Math.max(28, Math.min(72, 40 + vegetationAmount * 0.24));
    const land = `hsl(${landHue}, ${landSat}%, 42%)`;
    const sea = `hsla(205, 78%, ${45 - waterAmount * 0.12}%, 0.82)`;
    const ice = `rgba(255,255,255,${Math.max(0, 0.22 - waterAmount / 300)})`;
    const cloudBand = `radial-gradient(circle at 30% 40%, rgba(255,255,255,0.22), transparent 30%)`;

    const base = `radial-gradient(circle at 30% 30%, ${land} 24%, ${sea} 42%, ${land} 62%, ${sea} 100%)`;
    const detail = `radial-gradient(circle at 10% 20%, rgba(255,255,255,${Math.min(0.26, waterAmount / 220)}) 4%, transparent 7%),
        radial-gradient(circle at 75% 20%, rgba(255,255,255,${Math.min(0.22, waterAmount / 250)}) 5%, transparent 9%),
        radial-gradient(circle at 60% 70%, rgba(0,0,0,0.12) 15%, transparent 34%)`;
    const mountainsLayer = `radial-gradient(circle at 55% 35%, rgba(255,255,255,${mountainsAmount / 240}) 6%, transparent 12%),
        radial-gradient(circle at 40% 65%, rgba(0,0,0,${Math.min(0.18, mountainsAmount / 220)}) 12%, transparent 28%)`;

    return `${base}, ${detail}, ${mountainsLayer}, ${cloudBand}`;
}

function generateCloudPattern(waterAmount, vegetationAmount) {
    const coverage = 25 + waterAmount * 0.45;
    const density = 0.08 + vegetationAmount / 1400;
    return `radial-gradient(circle at 28% 38%, rgba(255,255,255,${Math.min(0.45, density + 0.1)}) 8%, transparent 16%),
            radial-gradient(circle at 62% 32%, rgba(255,255,255,${Math.min(0.4, density + 0.08)}) 10%, transparent 18%),
            radial-gradient(circle at 55% 72%, rgba(255,255,255,${Math.min(0.35, density + 0.07)}) 9%, transparent 16%),
            radial-gradient(circle at 40% 55%, rgba(255,255,255,${Math.min(0.3, 0.1 + coverage / 220)}) 7%, transparent 13%)`;
}

function generateSunGlow(type) {
    switch(type) {
        case "Red Dwarf":
            return "radial-gradient(circle, rgba(255,120,100,0.2), rgba(0,0,0,0) 60%)";
        case "Blue Giant":
            return "radial-gradient(circle, rgba(120,200,255,0.25), rgba(0,0,0,0) 60%)";
        case "White Star":
            return "radial-gradient(circle, rgba(255,255,255,0.28), rgba(0,0,0,0) 60%)";
        case "Binary Stars":
            return "radial-gradient(circle, rgba(255,235,150,0.22), rgba(255,160,160,0.08) 35%, rgba(0,0,0,0) 65%)";
        default:
            return "radial-gradient(circle, rgba(255,213,120,0.22), rgba(0,0,0,0) 60%)";
    }
}

// ===============================
// Habitability
// ===============================

function calculateHabitability(){

    let score = 40;

    if(
        temperature.value > -20 &&
        temperature.value < 50
    ){
        score += 25;
    }

    score += Number(atmosphere.value) / 4;

    score += Number(water.value) / 7;

    score += Number(vegetation.value) / 9;

    if(life.value==="Plants")
        score +=5;

    if(life.value==="Animals")
        score +=10;

    if(life.value==="Intelligent Civilization")
        score +=20;

    if(score>100)
        score=100;

    return Math.round(score);

}

// ===============================
// Gravity
// ===============================

function gravity(){

    let g =
    (planetSize.value/220).toFixed(2);

    return g+" g";

}

// ===============================
// Description
// ===============================

function generateDescription(){

    let text="";

    switch(life.value){

        case "None":
            text =
            "This planet is quiet and bare, with only faint winds in its atmosphere.";
        break;

        case "Plants":
            text =
            "Lush greens and mossy plains appear in pockets across the surface.";
        break;

        case "Animals":
            text =
            "A thriving biosphere pulses beneath the clouds, with diverse wildlife.";
        break;

        case "Intelligent Civilization":
            text =
            "Cities of light and technology dot the world, guided by intelligent life.";
        break;

    }

    description.textContent=text;

}

// ===============================
// Report
// ===============================

function updateReport(){

    reportName.textContent =
        planetName.value || "Unnamed Planet";

    reportGravity.textContent =
        gravity();

    reportTemp.textContent =
        temperature.value + "°C";

    reportAtmosphere.textContent =
        atmosphere.value + "%";

    reportLife.textContent =
        life.value;

    reportMoons.textContent =
        moons.value;

    reportStar.textContent =
        starType.value;

    reportHabitability.textContent =
        calculateHabitability()+"%";

    generateDescription();

}

// ===============================
// Random Planet
// ===============================

const names = [

"Nova Prime",
"Kepler X",
"Xeron",
"Titanis",
"Nebulon",
"Atlas",
"Eclipse",
"Aurora",
"Orion",
"Aether"

];

randomPlanet.onclick=function(){

    planetName.value=
        names[Math.floor(Math.random()*names.length)];

    planetColor.value=
        "#"+Math.floor(Math.random()*16777215)
        .toString(16)
        .padStart(6,"0");

    planetSize.value=
        Math.floor(Math.random()*180)+150;

    water.value=
        Math.floor(Math.random()*101);

    vegetation.value=
        Math.floor(Math.random()*101);

    mountains.value=
        Math.floor(Math.random()*101);

    atmosphere.value=
        Math.floor(Math.random()*101);

    temperature.value=
        Math.floor(Math.random()*250)-100;

    moons.value=
        Math.floor(Math.random()*6);

    rings.selectedIndex=
        Math.floor(Math.random()*2);

    starType.selectedIndex=
        Math.floor(Math.random()*starType.options.length);

    life.selectedIndex=
        Math.floor(Math.random()*life.options.length);

    playSound("random");
    updatePlanet();

};

// ===============================
// Reset
// ===============================

resetPlanet.onclick=function(){

    planetName.value="";

    planetColor.value="#4caf50";

    planetSize.value=220;

    water.value=50;

    vegetation.value=50;

    mountains.value=50;

    atmosphere.value=50;

    temperature.value=20;

    moons.value=1;

    rings.value="No";

    starType.value="Yellow Star";

    life.value="None";

    playSound("reset");
    updatePlanet();

};

// ===============================
// Audio
// ===============================

const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

function playSound(type){
    if(!audioCtx) return;
    audioCtx.resume().catch(() => {});

    const now = audioCtx.currentTime;
    const gain = audioCtx.createGain();
    const osc = audioCtx.createOscillator();
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    gain.gain.setValueAtTime(0.0001, now);

    switch(type){
        case "click":
            osc.type = "triangle";
            osc.frequency.setValueAtTime(720, now);
            gain.gain.exponentialRampToValueAtTime(0.12, now + 0.01);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);
            osc.frequency.exponentialRampToValueAtTime(520, now + 0.16);
            break;
        case "random":
            osc.type = "sine";
            osc.frequency.setValueAtTime(520, now);
            gain.gain.exponentialRampToValueAtTime(0.16, now + 0.02);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);
            osc.frequency.exponentialRampToValueAtTime(280, now + 0.35);
            break;
        case "reset":
            osc.type = "sawtooth";
            osc.frequency.setValueAtTime(280, now);
            gain.gain.exponentialRampToValueAtTime(0.14, now + 0.02);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.25);
            osc.frequency.exponentialRampToValueAtTime(180, now + 0.25);
            break;
        default:
            osc.type = "triangle";
            osc.frequency.setValueAtTime(440, now);
            gain.gain.exponentialRampToValueAtTime(0.12, now + 0.02);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);
    }

    osc.start(now);
    osc.stop(now + 0.4);
}

// ===============================
// Event Listeners
// ===============================

document.querySelectorAll("input, select").forEach(element=>{

    element.addEventListener("input",()=>{
        updatePlanet();
        playSound("click");
    });

    element.addEventListener("change",()=>{
        updatePlanet();
        playSound("click");
    });

});

// ===============================
// Start
// ===============================

updatePlanet();