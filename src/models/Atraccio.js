import { PuntInteres } from './PuntInteres.js';
import { calcularIva } from '../utils/utils.js';

export class Atraccio extends PuntInteres{

    horaris;
    preu;
    edat;
    moneda;

    constructor(id, pais, codi, ciutat, nom, direccio, tipus, latitud, longitud, puntuacio, horaris, preu, edat, moneda){
        super(id, pais, codi, ciutat, nom, direccio, tipus, latitud, longitud, puntuacio)
        this.horaris = horaris;
        this.preu = preu;
        this.edat = edat;
        this.moneda = moneda;
    }

    preuIva(){
       return calcularIva(this.preu, this.codi, this.moneda);
    }
}