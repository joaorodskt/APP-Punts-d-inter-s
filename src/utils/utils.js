
import { IVA } from '../const/const.js';

export const calcularIva = function(preu, codi, moneda){
    if(preu > 0){
        if (IVA){
            const valorIVA = IVA[codi];
            if(valorIVA){
                let preuIva = preu * valorIVA;
                return `${preuIva}${moneda} (IVA)`;
            }
        }  
        return  `${preu}${moneda} (No IVA)`;
    }
    else return  `Entrada gratuita`;
}

//calcularIVA segun pais
// preuIva() {

// }

//esApteTotPublic edad minima