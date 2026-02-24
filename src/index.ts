// Desarrolle un algoritmo estudiante que trabaje con una materia donde se puedan observar las notas 
// de laboratorio 1 y parcial 1

class poo{
nombre:string;
codigo:string;
laboratorio:number;
parcial:number;

constructor(_nombre:string, _codigo:string, _labo:number, _parcial:number){
    this.nombre = _nombre;
    this.codigo = _codigo;
    this.laboratorio = _labo;
    this.parcial = _parcial;

}

public mostrarDatos() : void{
    console.log( "Estudiante: "+ this.nombre+ " Sus notas son Laboratorio: "+ this.laboratorio 
    +" parcial: "+ this.parcial
    )
}

}

class logica{
nombre:string;
lab1:number;
lab2:number;
lab3:number;
par1:number;
par2:number;
par3:number;

constructor(nombre:string, lab1:number, lab2:number, lab3:number, par1:number, par2:number, par3:number){
    this.nombre=nombre;
    this.lab1=lab1;
    this.lab2=lab2;
    this.lab3=lab3;
    this.par1=par1;
    this.par2=par2;
    this.par3=par3;

}

public NotaFinal(): void{
    let C1= ((this.lab1*0.60)+(this.par1*0.40))/3;
    let C2= ((this.lab2*0.60)+(this.par2*0.40))/3;
    let C3= ((this.lab3*0.60)+(this.par3*0.40))/3;

    let NF= C1+C2+C3;

    console.log("El estudiante" +this.nombre, "Su nota final de logica es: "+NF);
}

}

//let estudiante1 = new poo("Jimmy Alberto", "U20230292", 8, 9);
let nombre= "ramirez"; 
let estudiante2 = new logica(nombre, 8,9,8,10,10,8);
//let estudiante3 = new poo();
//estudiante1.mostrarDatos();
estudiante2.NotaFinal();
