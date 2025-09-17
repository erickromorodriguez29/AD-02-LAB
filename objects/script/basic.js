const personalinformation = {
    name: "Erick",
    lastName: "Romo",
    age: 32,
    aboutMe: function() {
     return   "mi cancion favorita es la de 24 horas"
    },
    favoriteAnimals: ["perro", "gato", "tortuga", "tiburon", "delfin"],
    getArea: function(radius) {
        return Math.PI * radius * radius;
    }
}
// acceder a las propiedades del objeto notacion punto
console.log(personalinformation.lastName);
console.log(personalinformation.name);
console.log(personalinformation.age);
console.log(personalinformation.aboutMe());

console.log(personalinformation.favoriteAnimals);
console.log(personalinformation.favoriteAnimals[2]);
//destructuring es una forma de obtener valores de un objeto o array asiganandolos a variables
const {name, age, lastName, aboutMe} = personalinformation;
console.log("destructuring", +name);
console.log("destructuring", + age);
const {lastName, aboutMe} = personalinformation;
console.log("destructuring", +lastName);
console.log("destructuring", +aboutMe());
//destructuring de arrays
const [,third, ] = favoriteAnimals;
console.log(third);

console.log(Math.PI);
console.log(calculateCircumference(10));
//cambiar el valor de una propiedad
personalInformation.age = 33;
console.log(personalInformation.age);
//agregar una nueva propiedad
personalInformation.isMarried = true;
console.log(personalInformation.isMarried);