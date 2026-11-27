export class CSVReader {
    
    #file;

    constructor(file){
        this.#file = file;
    }

    readCSV(){
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
        
            reader.onload = (event) => {
                const text = event.target.result;
                const linies = text.trim().split("\n");
    
                resolve(linies);
            };
            reader.onerror = (error) => {
                reject("Error al cargar archivo");
            };
            reader.readAsText(this.#file, "UTF-8");
        });
    }

}