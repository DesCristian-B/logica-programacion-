const prompt = require("prompt-sync")();
//punto 1 vehículos 
class vehiculos {
    constructor(marca, modelo, año){
        this.marca = marca;
        this.modelo = modelo;
        this.año = año;
    };
obtenerDetalles (){
    return `marca: ${this.marca}, modelo: {this.modelo}, año: {this.año}`;
    };
};
class Carro extends vehiculos {
    constructor(marca,modelo, año, numero_puertas){
        super(marca, modelo, año);
        this.numero_puertas = numero_puertas;
    };
obtenerDetalles() {
    return `${super.obtenerDetalles()}, número de puertas: ${this.numero_puertas}`;
};
};
class Moto extends vehiculos {
    constructor(marca, modelo, año, cilindraje){
        super(marca, modelo, año, cilindraje);
        this.cilindraje = cilindraje;
    };
    obtenerDetalles(){
        return `${super.obtenerDetalles()}, cilindraje: ${this.cilindraje} cc`;    
    };
};
const auto1 = new Carro("Mazda", "niideos", 2007, 4);
const moto1 = new Moto("BMW", "fgh154", 2023, "125cc");
console.log(auto1.obtenerDetalles());
console.log(moto1.obtenerDetalles());



