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
import { URLTEMP } from "./const/const.js";
import { URLNUMHABITANTS } from "./const/const.js";

const divMapa = document.querySelector('#mapa');
const dropZone = document.querySelector("#dropzone");
const llista = document.getElementById("llista");
const total = document.getElementById("total");
const clearAll = document.querySelector("#netejar");
const tipus = document.querySelector("#tipus");
const ordenacio = document.querySelector('#ordenacio'); 
const inputNomPunt = document.querySelector('#filtre-nom');

let punts = [];

const mapa = new Mapa();

const setEspais = new Set();
const setAtraccios = new Set();
const setMuseus = new Set();

// Obternir la ubicació actual
const obtenirGeo = async function(){
    const geolocalitzador = new Geolocalitzador();
    const posicio = await geolocalitzador.obtenirPosicio();

    //Crear un marcador per la direcció atual
    mapa.pintarPunts(posicio.latitud, posicio.longitud, "Estás aqui", true);
}
document.addEventListener('DOMContentLoaded', obtenirGeo());

//Crear el punt d'acord amb el seu tipus
function crearPunt(columnes, id) {

    switch (columnes[TIPUS]) {
    case "Espai":
      return new Espai(
        id,
        columnes[PAIS],
        columnes[CODI],
        columnes[CIUTAT],
        columnes[NOM],
        columnes[DIRECCIO],
        columnes[TIPUS],
        parseFloat(columnes[LATITUD]),
        parseFloat(columnes[LONGITUD]),
        parseFloat(columnes[PUNTUACIO])
      );
    case "Atraccio":
        return new Atraccio(
            id,
            columnes[PAIS],
            columnes[CODI],
            columnes[CIUTAT],
            columnes[NOM],
            columnes[DIRECCIO],
            columnes[TIPUS],
            parseFloat(columnes[LATITUD]),
            parseFloat(columnes[LONGITUD]),
            parseFloat(columnes[PUNTUACIO]),
            columnes[HORARIS],
            parseFloat(columnes[PREU]),
            columnes[EDAT],
            columnes[MONEDA]
      )
    case "Museu":
        return new Museu(
            id,
        columnes[PAIS],
        columnes[CODI],
        columnes[CIUTAT],
        columnes[NOM],
        columnes[DIRECCIO],
        columnes[TIPUS],
        parseFloat(columnes[LATITUD]),
        parseFloat(columnes[LONGITUD]),
        parseFloat(columnes[PUNTUACIO]),
        columnes[HORARIS],
        parseFloat(columnes[PREU]),
        columnes[MONEDA],
        columnes[DESCRIPCIO]
        )  
    }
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
    createOptionsMenu();
    const fitxer = event.dataTransfer.files;
    let info = await loadFiles(fitxer);
    
    // Reiniciem l'array i hi afegim totes les files (la 0 és la capçalera)
    punts = [];
    setEspais.clear();
    setAtraccios.clear();
    setMuseus.clear();

    for(let i=1; i<info.length; i++){
        let columnes = info[i].split(";");

        //L'identificador ID serà l'ìndice del bucle
        let punt = crearPunt(columnes, i);

        punts.push(punt);
        classificarPunt(punt);
    }

    // Es crida UNA sola vegada amb tot l'array
    actualitzarLista();

    const lat = JSON.stringify(punts[0]["latitud"]);
    const lon = JSON.stringify(punts[0]["longitud"]);
    const city = punts[0]["ciutat"];

    const temperature = await obtenirClima(lat, lon);
    const population = await obtenirHabitants(city);

    showCityInfo(city, population, temperature);
});



const loadFiles = async function(fitxers){
    if(fitxers && fitxers.length > 0){
        let fitxer = fitxers[0];
        
        //Comprobar que és un CSV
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

//Funció per obtenir el clima
const obtenirClima = async function(lat, lon) {
    const forecastData = `${URLTEMP}/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`

    try{
        const response = await fetch(forecastData);

        if(!response.ok){
            throw new Error(`Error HTTP: ${response.error}`);
        }

        const data = await response.json();

        return data.current_weather.temperature;
    }
    catch(error){
        console.error(error);
    }
}

//Funció per obtenir numero habitants
const obtenirHabitants = async function(city) {
    const habitantsData = `${URLNUMHABITANTS}/v1/search?name=${city}&count=1&language=ca&format=json`;

    try{
        const response = await fetch(habitantsData);

        if(!response.ok){
            throw new Error(`Error HTTP: ${response.error}`);
        }

        const data = await response.json();

        return data.results[0].population;
    }
    catch(error){
        console.error(error);
    }
}

// Crea l'element (card) d'UN punt turístic
function crearElementPunt(punt) {
    const card = document.createElement("article");

    // Nom
    const titol = document.createElement("h3");
    titol.textContent = punt.nom;
    card.appendChild(titol);
    card.classList.add("punt")

    //Descipció punt
    const descricao = `
        <h3>${punt.nom}</h3><br>
        <b>${punt.direccio}</b><br>
        <p>Puntuació: ${punt.puntuacio}</p>
        `;

    //Pintar punt amb la descripció
    mapa.pintarPunts(punt.latitud, punt.longitud, descricao, false);

    const info = [];

    //Card personalitzat segons el tipus
    if(punt instanceof Espai){
        card.classList.add("tipus-espai");
        info.push(`Tipus: ${punt.tipus}`);
        
    }
    else if(punt instanceof Atraccio){
        card.classList.add("tipus-atraccio");
        info.push(`Tipus: ${punt.tipus}`);
        info.push(`Horaris: ${punt.horaris}`);
        info.push(`Preu: ${punt.preuIva()}`)
        //Tots els publics

    }
    else if(punt instanceof Museu){
        card.classList.add("tipus-museu");
        info.push(punt.ciutat);
        info.push(`Tipus: ${punt.tipus}`);
        info.push(`Horaris: ${punt.horaris}`);
        info.push(`Preu: ${punt.preuIva()}`)

        const desc = document.createElement("p");
        desc.textContent = "Descripció: " + punt.descripcio;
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
            const conf = confirm(`Estàs segur que vols eliminar ${punt.nom}?`);
            if(conf){
                punts = punts.filter((p) => p !== punt);
                setEspais.delete(punt);
                setAtraccios.delete(punt);
                setMuseus.delete(punt);
                actualitzarLista();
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

function showCityInfo(city, population, temperature) {
    //Remove la info si já existeix
    divMapa.querySelector('.card')?.remove();

    const card = document.createElement('div');
    card.classList.add('card');

    const title = document.createElement('h3');
    title.textContent = city;

    const pHabitants = document.createElement('p');
    pHabitants.textContent = 'Habitants: ' + population;

    const pTemperature = document.createElement('p');
    pTemperature.textContent = 'Temperatura: ' + temperature + ' °C';

    card.appendChild(title);
    card.appendChild(pHabitants);
    card.appendChild(pTemperature);

    divMapa.appendChild(card);
}

const netejaTot = () => {
    punts = [];
    setEspais.clear();
    setAtraccios.clear();
    setMuseus.clear();
    mostrarPunts(punts);
    mapa.borrarPunts();
    divMapa.querySelector('.card')?.remove();
};
clearAll.addEventListener('click', netejaTot);

//Funció per cear opcions menu desplegable
const createOptionsMenu = () => {
    const options = ['Tots', 'Espais', 'Atraccions', 'Museus'];

    options.forEach(item => {
        const option = document.createElement('option');
        option.value = item;
        option.textContent = item;
        tipus.appendChild(option);
        option.value = item.toLocaleLowerCase();
    });
};

const classificarPunt = (punt) => {
    switch (punt.tipus) {
        case "Espai":    setEspais.add(punt);    break;
        case "Atraccio": setAtraccios.add(punt); break;
        case "Museu":    setMuseus.add(punt);    break;
    }
};

const filtrarPerTipus = () => {
    if(tipus.value === "espais"){ return Array.from(setEspais); }
    else if(tipus.value === "atraccions"){ return Array.from(setAtraccios); }
    else if(tipus.value === "museus"){ return Array.from(setMuseus); }
    else{ return Array.from(punts); }
};

const ordenarPunts = (llistaPunts) => {
    const copia = Array.from(llistaPunts);

    if(ordenacio.value === "asc"){
        copia.sort((a, b) => a.nom.localeCompare(b.nom, "ca"));
    }
    else if(ordenacio.value === "desc"){
        copia.sort((a, b) => b.nom.localeCompare(a.nom, "ca"));
    }
    
    return copia;
};

const filtrarPerNom = (llistaPunts) => {
    const text = inputNomPunt.value.trim().toLowerCase();

    if(text === ""){
        return llistaPunts
    }

    return llistaPunts.filter((p) => p.nom.toLowerCase().includes(text));
};

const actualitzarLista = () => {
    const filtratsPerTipus = filtrarPerTipus();
    const filtratsPerNom = filtrarPerNom(filtratsPerTipus);
    const ordenats = ordenarPunts(filtratsPerNom);

    mapa.borrarPunts();
    mostrarPunts(ordenats);
}

tipus.addEventListener('change', actualitzarLista);
ordenacio.addEventListener('change', actualitzarLista);
inputNomPunt.addEventListener('input', actualitzarLista);