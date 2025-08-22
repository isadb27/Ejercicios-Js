
// Ejercicio 1.1
var nombre = "Ana";
console.log("Nombre inicial con var:", nombre);
nombre = "María"; 
console.log("Nombre reasignado con var:", nombre);

// Ejercicio 1.2
try {
    const apellido = "López";
    console.log("Apellido inicial con const:", apellido);
    console.log("Intento reasignar apellido con const (falló).");
} catch (error) {
    console.log("Error al reasignar const:", error.message);
}

// Ejercicio 1.3
if (false) {
    let edad = 25;
}
console.log("La variable declarada con let dentro de un bloque no existe fuera de él.");



// Ejercicio 2.1
const texto = "Hola";       // string
const numero = 42;          // number
const booleano = true;      // boolean
const nulo = null;          // null
let indefinido;             // undefined

console.log(typeof texto, typeof numero, typeof booleano, typeof nulo, typeof indefinido);

// Ejercicio 2.2
const persona = { nombre: "Laura", edad: 30 };
const hobbies = ["leer", "correr", "viajar"];

console.log("Tipo de persona:", typeof persona); 
console.log("Tipo de hobbies:", typeof hobbies); 


// Ejercicio 3.1 (Implícita)
let numero1 = 10;
let numero2 = "5";
console.log("numero1 + numero2 =", numero1 + numero2); // concatenación
console.log("numero1 * numero2 =", numero1 * numero2); // conversión implícita a número

// Ejercicio 3.2 (Explícita)
console.log("String(25):", String(25));
console.log("Number('100'):", Number("100"));
console.log("Boolean(''):", Boolean(""));
console.log("Boolean('hola'):", Boolean("hola"));


// Ejercicio 4.1
console.log("10 === '10':", 10 === "10"); // false, compara valor y tipo
console.log("10 == '10':", 10 == "10");   // true, compara solo valor

// Ejercicio 4.2
let numeroCheck = 7;
if (numeroCheck % 2 === 0) {
    console.log(`${numeroCheck} es par`);
} else {
    console.log(`${numeroCheck} es impar`);
}

// Ejercicio 4.3
for (let i = 1; i <= 5; i++) {
    console.log(i);
}

// Ejercicio 4.4
try {
    throw new Error("Este es un error.");
} catch (error) {
    console.log("Error capturado:", error.message);
}


// Ejercicio 5.1
function multiplicar(a, b) {
    return a * b;
}
console.log("Multiplicar (función tradicional):", multiplicar(4, 5));

// Ejercicio 5.2
const multiplicarArrow = (a, b) => a * b;
console.log("Multiplicar (arrow function):", multiplicarArrow(6, 3));

// Ejercicio 5.3
const saludar = () => "¡Hola a todos!";
console.log(saludar());


// Ejercicio 6.1
let globalVar = "Soy global";
function miFuncion() {
    let localVar = "Soy local";
    console.log(globalVar); 
    console.log(localVar);  
}
miFuncion();
console.log(globalVar); 

// Ejercicio 6.2
const coche = {
    marca: "Toyota",
    mostrarMarca: function () {
        console.log("La marca es:", this.marca);
    }
};
coche.mostrarMarca();


// Ejercicio 7.1 (Mutables)
let frutas = ["Manzana", "Banana"];
console.log("Array inicial:", frutas);
frutas.push("Naranja");
console.log("Después de push:", frutas);
frutas.pop();
console.log("Después de pop:", frutas);

// Ejercicio 7.2 (Inmutables)
const numeros = [1, 2, 3];
const numerosDobles = numeros.map(n => n * 2);
console.log("Numeros dobles:", numerosDobles);
const mayoresA1 = numeros.filter(n => n > 1);
console.log("Numeros mayores a 1:", mayoresA1);

// Ejercicio 7.3 (Iteración)
frutas.forEach(fruta => console.log("Fruta:", fruta));
console.log("find Banana:", frutas.find(f => f === "Banana"));
console.log("findIndex Manzana:", frutas.findIndex(f => f === "Manzana"));


// Ejercicio 8.1
const libro = {
    titulo: "Cien Años de Soledad",
    autor: "Gabriel García Márquez",
    mostrarInfo: function () {
        console.log(`"${this.titulo}" de ${this.autor}`);
    }
};
libro.mostrarInfo();

// Ejercicio 8.2
class Animal {
    constructor(nombre) {
        this.nombre = nombre;
    }
    saludar() {
        return `Hola, soy ${this.nombre}`;
    }
}
const gato = new Animal("Michi");
console.log(gato.saludar());

// Ejercicio 8.3
class Perro extends Animal {
    constructor(nombre, raza) {
        super(nombre);
        this.raza = raza;
    }
}
const miPerro = new Perro("Firulais", "Labrador");
console.log(miPerro.saludar(), "y soy un", miPerro.raza);
