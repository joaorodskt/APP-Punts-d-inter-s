
import { Geolocalitzador } from "./services/Geolocalitzador.js";
import { PuntInteres } from "./models/PuntInteres.js";
import { Espai } from "./models/Espai.js";
import { Museu } from "./models/Museu.js";
import { Atraccio } from "./models/Atraccio.js"
import { COORD } from './const/const.js';
import { Mapa } from './services/Mapa.js';
import { CSVReader } from "./services/CSVReader.js";
import { PAIS } from "./const/const.js";
import { CODI } from "./const/const.js";
import { CIUTAT } from "./const/const.js";
import { TIPUS } from "./const/const.js";
import { NOM } from "./const/const.js";
import { DIRECCIO } from "./const/const.js";
import { LATITUD } from "./const/const.js";
import { LONGITUD } from "./const/const.js";
import { HORARIS } from "./const/const.js";
import { PREU } from "./const/const.js";
import { DESCRIPCIO } from "./const/const.js";
import { PUNTUACIO } from "./const/const.js";
import { EDAT } from "./const/const.js";
import { MONEDA } from "./const/const.js";

//const el = document.querySelector('#mapa');
const dropZone = document.querySelector("#dropzone");
const llista = document.getElementById("llista");
const total = document.getElementById("total");

let punts = [];

const mapa = new Mapa();

// Obternir la ubicació actual

const obtenirGeo = async function(){
    const geolocalitzador = new Geolocalitzador();
    const posicio = await geolocalitzador.obtenirPosicio();
    console.log(posicio.latitud, posicio.longitud);

    //Crear un marcador per la direcció atual
    mapa.pintarPunts(posicio.latitud, posicio.longitud, "Estás aqui", true);
}

dropZone.addEventListener('dragover', function(event){
    dropZone.classList.add("dropzoneOver");
    event.preventDefault();
});

dropZone.addEventListener('dragleave', function(event){
    dropZone.classList.remove("dropzoneOver");
    event.preventDefault();
});

dropZone.addEventListener('drop', async function(event){
    dropZone.classList.remove("dropzoneOver");
    event.preventDefault();
    const fitxer = event.dataTransfer.files;
    let info = await loadFiles(fitxer);
    
    // Reiniciem l'array i hi afegim totes les files (la 0 és la capçalera)
    punts = [];
    for(let i=1; i<info.length; i++){
        // Saltem línies buides (per exemple l'última línia del fitxer)
        if(info[i].trim() === ""){
            continue;
        }

        let punt = info[i].split(";");
        punts.push(punt);
    }

    // Es crida UNA sola vegada amb tot l'array
    mostrarPunts(punts);
});

const loadFiles = async function(fitxers){
    if(fitxers && fitxers.length > 0){
        let fitxer = fitxers[0];
        
        const extensio = fitxer.name.split(".")[1];
        if(extensio != "csv"){
            alert("El fitxer no és csv");
        }
        else{
            const reader = new CSVReader(fitxer);
            const linies = await reader.readCSV();
            return linies;
        }
    }
}

mapa.pintarMapa(COORD.lat, COORD.long);

obtenirGeo();

// Converteix "Atracció" -> "atraccio" per fer-ho servir com a classe CSS
function normalitzar(text) {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

// Crea l'element (card) d'UN punt turístic
function crearElementPunt(punt) {
    const card = document.createElement("article");
    card.classList.add("punt", `tipus-${normalitzar(punt[TIPUS])}`);

    // Nom
    const titol = document.createElement("h3");
    titol.textContent = punt[NOM];
    card.appendChild(titol);

    const info = [];

    //Card personalitzat segons el tipus
    if(normalitzar(punt[TIPUS]) === "espai"){
        
        info.push(`Tipus: ${punt[TIPUS]}`);
        
        
    }
    else if(normalitzar(punt[TIPUS]) === "atraccio"){
        info.push(`Tipus: ${punt[TIPUS]}`);
        info.push(`Horaris: ${punt[HORARIS]}`);
        info.push(`Preu: ${punt[PREU]}`)
        //Tots els publics
    }
    else if(normalitzar(punt[TIPUS]) === "museu"){
        info.push(punt[CIUTAT]);
        info.push(`Tipus: ${punt[TIPUS]}`);
        info.push(`Horaris: ${punt[HORARIS]}`);
        info.push(`Preu: ${punt[PREU]}`)

        const desc = document.createElement("p");
        desc.textContent = "Descripció: " + punt[DESCRIPCIO];
        card.appendChild(desc);
    }

    const linia = document.createElement("p");
    linia.textContent = info.join(" | ");
    card.appendChild(linia);
    

    // Botó delete
    const btnDelete = document.createElement("button");
        btnDelete.type = "button";
        btnDelete.classList.add("btn-delete");
        btnDelete.textContent = "delete";
        btnDelete.addEventListener("click", () => {
            const conf = confirm(`Estàs segur que vols eliminar ${punt[NOM]}?`);
            if(conf){
                punts = punts.filter((p) => p !== punt);
                mostrarPunts(punts);
            }
        });
        card.appendChild(btnDelete);

        return card;
}

// Buida la llista i hi afegeix un card per cada punt
function mostrarPunts(llistaPunts) {
    llista.innerHTML = "";

    if (llistaPunts.length === 0) {
    const buit = document.createElement("p");
    buit.classList.add("buit");
    buit.textContent = "No hi ha informació per mostrar";
    llista.appendChild(buit);
    } else {
    llistaPunts.forEach((punt) => {
        llista.appendChild(crearElementPunt(punt));
    });
    }

    total.textContent = "Número total: " + llistaPunts.length;
}
