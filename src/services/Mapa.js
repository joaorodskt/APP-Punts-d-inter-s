export class Mapa{

    #map;

    constructor(){
        this.#map;
    }

    pintarMapa(lat, long){
        this.#map = L.map("mapa").setView([lat, long], 13);

        L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
            maxZoom: 19,
            attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        }).addTo(this.#map);
    }

    pintarPunts(lat, long, desc, isWindowOpen = false){
        var marker = L.marker([lat, long]).addTo(this.#map);
        marker.bindPopup(desc);
        if(isWindowOpen){
            marker.openPopup();
        }
    }

    borrarPunts() {
        this.#map.eachLayer(layer => {
            if (layer instanceof L.Marker) {
            this.#map.removeLayer(layer);
            }
        });
    }

}