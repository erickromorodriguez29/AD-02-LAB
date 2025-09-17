/* 
¿que es una funcion ?
    Una funcion es un bloque de codigo que se utiliza para realizar una tarea especifica.
    es una fusion que se puede llamar  en otro momento para se usada orma uno de declarar funsion
*/
/* forma de declarar funciones funsion delcaracion o statement pasa por un proceso llamdado histing
esto quiere decir que spn los primero de nuestro codigo en ser ejecutado por el compilador  */
console.log(saludar("erick"));
function saludar(name){
    //console.log("Hola " + name);
    retune  name;
}

const addTwoNumbers = function(a, b){
    return a + b;
}
const martes = () => {
    console.log("Hola Martes");
}
const nameMayus = (name) => {
    const mayu = name.toUpperCase();
    return `tu nombre fue puesto en mayusculas: ${mayu}`;

}

// forma uno de hacer funsiones 
const saludar1 = saludar("josue");
console.log(saludar("erick"));
saludar("fernando");
console.log(saludar1);

const suma1 = addTwoNumbers(10, 15);
console.log(suma1);
console.log(addTwoNumbers(20, 32));

martes();
console.log(martes());
console.log(nameMayus("erick"));



const option = +prompt("elige una opcion: \n 1.saludar \n 2.sumar dos numeros \n 3.martes \n 4.nombre en mayusculas");
switch(option){
    case 1:
        const name = prompt("ingresa tu nombre");
        console.log(saludar(name));
        break;
    case 2:
        const num1 = +prompt("ingresa el primer numero");
        const num2 = +prompt("ingresa el segundo numero");
        console.log(addTwoNumbers(num1, num2));
        break;
    case 3:
        console.log(martes());
        break;
    case 4:
        const name1 = prompt("ingresa tu nombre");
        console.log(nameMayus(name1));
        break;
    default:
        console.log("opcion no valida");
}