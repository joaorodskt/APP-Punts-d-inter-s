import { PuntInteres } from './PuntInteres.js';

export class Museu extends PuntInteres{
    horaris; 
    preu;
    moneda;
    descripcio;

    constructor(id, pais, codi, ciutat, nom, direccio, tipus, latitud, longitud, puntuacio, horaris, preu, moneda, descripcio){
        super(id, pais, codi, ciutat, nom, direccio, tipus, latitud, longitud, puntuacio),
        this.horaris = horaris,
        this.preu = preu,
        this.moneda = moneda,
        this.descripcio = descripcio
    }

    /*preuIva(){
        return 
    }*/
}