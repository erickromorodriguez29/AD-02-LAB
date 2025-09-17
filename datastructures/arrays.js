//inicializacion 
const animales= ['perro', 'gato', 'elefante', 'jirafa']
console.log(animales.length);
console.log(animales[2]);
console.log(animales);
animales[2]='tigre';
console.log(animales[2]);
console.log(animales);
animales[4]='mono';
console.log(animales);
animales.push('leon');
animales.unshift('lobo');
console.log(animales.pop());
console.log(animales);
console.log(animales.shift());
console.log(animales);
/* 
metodo que no mutan el array, metodos funcionales map() ejecuta toda  una operacion sobre todos los elementos del array y devuelve un array nuevo al resultado

*/
const edades = [2, 5, 8, 12, 28, 20,29,59];
const edadesPorDos = edades.map(edad, index, array) => {
    
console.log({edad});
console.log({index});
console.log({array});
return edad * 2;
});

/*metodo filter */
const edadesMayores = edades.filter(edad => edad > 18);
console.log({"filter"});
console.log(edadesMayores);
/* metodo find reemplazando el elemento  */
edadesMayores.splice(2,6);
const edadesnuevas = edadesPorDos.splice(1,1,30);
const edadessinfin = edadesnuevas.splice(3);
const edadesnegativo = edadesPorDos.splice(-3);
console.log(edadesnuevas);
console.log(edadessinfin);
console.log(edadesnegativo);
