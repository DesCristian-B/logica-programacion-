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

// Punto 2
class Empleado {
    constructor(nombre, edad, salarioBase){
        this.nombre = nombre;
        this.edad = edad;
        this.salarioBase = salarioBase;
    };
    calcularSalario(){
        return this.salarioBase;
    };
};

class Gerente extends Empleado {
    constructor(nombre, edad, salarioBase, bonificacion){
        super(nombre, edad, salarioBase);
        this.bonificacion = bonificacion;
    };
    calcularSalario(){
        return this.salarioBase + this.bonificacion;
    };
};

class Desarrollador extends Empleado {
    constructor(nombre, edad, salarioBase, lenguaje){
        super(nombre, edad, salarioBase);
        this.lenguaje = lenguaje;
    };
    calcularSalario(){
        return this.salarioBase;
    };
};

const empleado1 = new Empleado("Ana", 30, 1000);
const gerente1 = new Gerente("Luis", 40, 2000, 500);
const dev1 = new Desarrollador("Carlos", 25, 1500, "JavaScript");

console.log(`Salario de ${empleado1.nombre}: ${empleado1.calcularSalario()}`);
console.log(`Salario de ${gerente1.nombre}: ${gerente1.calcularSalario()}`);
console.log(`Salario de ${dev1.nombre} (${dev1.lenguaje}): ${dev1.calcularSalario()}`);

// Punto 3
class Producto {
    constructor(nombre, precio, marca){
        this.nombre = nombre;
        this.precio = precio;
        this.marca = marca;
    };
    descripcion(){
        return `${this.nombre} de la marca ${this.marca}, precio: $${this.precio}`;
    };
};

class Telefono extends Producto {
    constructor(nombre, precio, marca, almacenamiento, ram){
        super(nombre, precio, marca);
        this.almacenamiento = almacenamiento;
        this.ram = ram;
    };
    descripcion(){
        return `${super.descripcion()}, ${this.almacenamiento}GB, RAM: ${this.ram}GB`;
    };
};

class Laptop extends Producto {
    constructor(nombre, precio, marca, procesador, pulgadas){
        super(nombre, precio, marca);
        this.procesador = procesador;
        this.pulgadas = pulgadas;
    };
    descripcion(){
        return `${super.descripcion()}, procesador: ${this.procesador}, pantalla: ${this.pulgadas}"`;
    };
};

const telefono1 = new Telefono("Galaxy S21", 800, "Samsung", 128, 8);
const laptop1 = new Laptop("MacBook Air", 1200, "Apple", "M1", 13);

console.log(telefono1.descripcion());
console.log(laptop1.descripcion());

//Punto 4
class Figura {
    constructor(color){
        this.color = color;
    };
    area(){
        return 0;
    };
};

class Rectangulo extends Figura {
    constructor(color, base, altura){
        super(color);
        this.base = base;
        this.altura = altura;
    };
    area(){
        return this.base * this.altura;
    };
};

class Circulo extends Figura {
    constructor(color, radio){
        super(color);
        this.radio = radio;
    };
    area(){
        return Math.PI * (this.radio ** 2);
    };
};

const rect1 = new Rectangulo("rojo", 5, 10);
const circ1 = new Circulo("azul", 4);

console.log(`Área del rectángulo (${rect1.color}): ${rect1.area()}`);
console.log(`Área del círculo (${circ1.color}): ${circ1.area().toFixed(2)}`);

//Punto 5
class Animal {
    constructor(nombre, edad){
        this.nombre = nombre;
        this.edad = edad;
    };
    emitirSonido(){
        return "Sonido genérico";
    };
};

class Perro extends Animal {
    emitirSonido(){
        return "Guau guau!";
    };
};

class Gato extends Animal {
    emitirSonido(){
        return "Miau!";
    };
};

const perro1 = new Perro("Firulais", 3);
const gato1 = new Gato("Michi", 2);

console.log(`${perro1.nombre} dice: ${perro1.emitirSonido()}`);
console.log(`${gato1.nombre} dice: ${gato1.emitirSonido()}`);





