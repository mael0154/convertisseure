const selectCat = document.getElementById('category');
const selectType = document.getElementById('conversion-type');
const ecranSaisie = document.getElementById('valeur-ecran');
const resValue = document.getElementById('result-value');
const labelIn = document.getElementById('unite-depart');
const labelOut = document.getElementById('unite-arrivee');
const pave = document.getElementById('pave');

let valeurSaisie = "0"; // Stocke le texte tapé

const conversionData = {
    distance: [
        { id: 'km-mi', label: 'Kilomètres ➔ Miles', in: 'km', out: 'mi', formula: v => v * 0.621371 },
        { id: 'm-ft', label: 'Mètres ➔ Pieds', in: 'm', out: 'ft', formula: v => v * 3.28084 }
    ],
    weight: [
        { id: 'kg-lbs', label: 'Kilogrammes ➔ Livres', in: 'kg', out: 'lbs', formula: v => v * 2.20462 }
    ],
    temperature: [
        { id: 'c-f', label: 'Celsius ➔ Fahrenheit', in: '°C', out: '°F', formula: v => (v * 9/5) + 32 }
    ]
};

function updateOptions() {
    const cat = selectCat.value;
    selectType.innerHTML = '';
    conversionData[cat].forEach(conv => {
        const opt = document.createElement('option');
        opt.value = conv.id;
        opt.textContent = conv.label;
        selectType.appendChild(opt);
    });
    updateLabels();
}

function updateLabels() {
    const cat = selectCat.value;
    const currentId = selectType.value;
    const currentConv = conversionData[cat].find(c => c.id === currentId);

    if (currentConv) {
        labelIn.textContent = currentConv.in;
        labelOut.textContent = currentConv.out;
    }
    calculate();
}

function calculate() {
    const numericValue = parseFloat(valeurSaisie) || 0;
    ecranSaisie.textContent = valeurSaisie;

    const cat = selectCat.value;
    const currentId = selectType.value;
    const currentConv = conversionData[cat].find(c => c.id === currentId);

    if (currentConv) {
        let res = currentConv.formula(numericValue);
        resValue.textContent = Number(res.toFixed(2));
    }
}

// --- INTERACTIVITÉ : GESTION DU PAVÉ NUMÉRIQUE ---
pave.addEventListener('click', (e) => {
    if (!e.target.classList.contains('btn-touche')) return;
    
    const touche = e.target.getAttribute('data-val');

    if (touche === 'C') {
        valeurSaisie = "0"; // Tout effacer
    } else if (touche === 'back') {
        // Effacer le dernier chiffre
        valeurSaisie = valeurSaisie.slice(0, -1);
        if (valeurSaisie === "" || valeurSaisie === "-") valeurSaisie = "0";
    } else if (touche === '.') {
        // Éviter de mettre deux virgules
        if (!valeurSaisie.includes('.')) {
            valeurSaisie += '.';
        }
    } else if (touche === '+/-') {
        // Changer le signe (positif/négatif)
        if (valeurSaisie.startsWith('-')) {
            valeurSaisie = valeurSaisie.slice(1);
        } else if (valeurSaisie !== "0") {
            valeurSaisie = '-' + valeurSaisie;
        }
    } else {
        // Taper un chiffre
        if (valeurSaisie === "0") {
            valeurSaisie = touche;
        } else {
            valeurSaisie += touche;
        }
    }

    calculate();
});

// Permet aussi d'utiliser le vrai clavier physique du Chromebook
window.addEventListener('keydown', (e) => {
    if (e.key >= '0' && e.key <= '9') {
        if (valeurSaisie === "0") valeurSaisie = e.key;
        else valeurSaisie += e.key;
    } else if (e.key === '.' || e.key === ',') {
        if (!valeurSaisie.includes('.')) valeurSaisie += '.';
    } else if (e.key === 'Backspace') {
        valeurSaisie = valeurSaisie.slice(0, -1);
        if (valeurSaisie === "") valeurSaisie = "0";
    } else if (e.key === 'Escape') {
        valeurSaisie = "0";
    }
    calculate();
});

selectCat.addEventListener('change', updateOptions);
selectType.addEventListener('change', updateLabels);

// Lancement
updateOptions();