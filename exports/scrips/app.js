import{Operations} from"./scripts/operations.js";
import{capitalize,capitalizeEvenLetters}from"./scripts/text.js";
console.log("la suma de 2 y 4 es :" + Operations.add(2, 4));
console.log("el total con iva de 100 es :" + Operations.getTotalWithIva(100));
console.log("el iva de 100 es :" + Operations.getIva(100));
console.log("el isr de 15000 es :" + Operations.getISR(15000) + " de ISR");

console.log("Salario neto: " + Operations.getSalaryMinusISR(15000));
console.log(capitalize("hola mundo desde javascript"));
console.log(capitalizeEvenLetters("hola mundo desde javascript"));