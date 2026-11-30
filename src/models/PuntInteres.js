export class PuntInteres{
    #id;
    #pais;
    #codi;
    #ciutat;
   

    static totalPuntsInteres;

    constructor(id, pais, codi, ciutat, nom, direccio, tipus, latitud, longitud, puntuacio){
        this.#id = id;
        this.#pais = pais;
        this.#codi = codi;
        this.#ciutat = ciutat;
        this.nom = nom;
        this.direccio = direccio;
        this.tipus = tipus;
        this.latitud = latitud;
        this.longitud = longitud;
        this.puntuacio = puntuacio;
    }

    get id(){
        return this.#id;
    }

    set id(valor){
        if(valor < 0){
            throw new RangeError("Id no pot ser negatiu");
        }
        this.#id = valor;
    }

    get pais(){
        return this.#pais;
    }

    set pais(valor){
        this.#id = valor;
    }

    get codi(){
        return this.#codi;
    }

    set codi(valor){
        if(valor > 0){
            throw new RangeError("Codi no pot ser negatiu");
        }
        this.#codi = valor;
    }

    get ciutat(){
        return this.#ciutat;
    }

    set ciutat(valor){
        this.#ciutat = valor;
    }

    static obtenirTotalElements(){
        return this.totalPuntsInteres;
    }
}