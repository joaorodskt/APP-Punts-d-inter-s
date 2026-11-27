
import { Geolocalitzador } from "./services/Geolocalitzador.js";
import { COORD } from './const/const.js';
import { Mapa } from './services/Mapa.js';
import { CSVReader } from "./services/CSVReader.js";
import { TIPUS } from "./const/const.js";

const el = document.querySelector('#mapa');
const dropZone = document.querySelector("#dropzone");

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
    //console.log(info);  
    for(let i=1; i<info.length; i++){
        let punt = info[i].split(";");
        if(punt[TIPUS] === "Espai"){
            console.log(punt);
        }
    }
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
