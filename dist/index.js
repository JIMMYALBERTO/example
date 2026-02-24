"use strict";
// Desarrolle un algoritmo estudiante que trabaje con una materia donde se puedan observar las notas 
// de laboratorio 1 y parcial 1
Object.defineProperty(exports, "__esModule", { value: true });
class poo {
    constructor(_nombre, _codigo, _labo, _parcial) {
        this.nombre = _nombre;
        this.codigo = _codigo;
        this.laboratorio = _labo;
        this.parcial = _parcial;
    }
    mostrarDatos() {
        console.log("Estudiante: " + this.nombre + " Sus notas son Laboratorio: " + this.laboratorio
            + " parcial: " + this.parcial);
    }
}
class logica {
    constructor(nombre, lab1, lab2, lab3, par1, par2, par3) {
        this.nombre = nombre;
        this.lab1 = lab1;
        this.lab2 = lab2;
        this.lab3 = lab3;
        this.par1 = par1;
        this.par2 = par2;
        this.par3 = par3;
    }
    NotaFinal() {
        let C1 = ((this.lab1 * 0.60) + (this.par1 * 0.40)) / 3;
        let C2 = ((this.lab2 * 0.60) + (this.par2 * 0.40)) / 3;
        let C3 = ((this.lab3 * 0.60) + (this.par3 * 0.40)) / 3;
        let NF = C1 + C2 + C3;
        console.log("El estudiante" + this.nombre, "Su nota final de logica es: " + NF);
    }
}
//let estudiante1 = new poo("Jimmy Alberto", "U20230292", 8, 9);
let nombre = "ramirez";
let estudiante2 = new logica(nombre, 8, 9, 8, 10, 10, 8);
//let estudiante3 = new poo();
//estudiante1.mostrarDatos();
estudiante2.NotaFinal();
//# sourceMappingURL=index.js.map