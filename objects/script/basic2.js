const personalinformation = {
    name: "Erick",
    lastName: "Romo",
    age: 32,

    aboutMe: function() {
        return `Hola, soy ${this.name} ${this.lastName} y tengo ${this.age} años.`;
    },

    favoriteAnimals: ["perro", "gato", "tortuga", "tiburón", "delfín"],

    getArea: function(radius) {
        return Math.PI * radius * radius;
    },

    showAnimals: function() {
        this.favoriteAnimals.forEach(function(animal) {
            console.log(animal);
        });
    }
};

console.log(personalinformation.aboutMe());
personalinformation.showAnimals();