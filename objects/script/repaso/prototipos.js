function character(name, level, power, xp)
{
    this.name = name;
    this.level = level;
    this.power = power;
    this.xp = xp;
}
const warrior = new character("warrior", 10, 100, 300);
const superman = new character("superman", 20, 200, 500);
console.log(warrior);
console.log(superman);
console.log(warrior.name);
console.log(superman["level"]);


character.prototype.damage = function() {
    return `deacurdo con su poder de ${this.power} el personaje * ${this.name} puede hacer $${this.power * .15} de daño`;

}
console.log(warrior.damage());
console.log(superman.damage());
// agregar una propiedad mas experiencia o xp 
// crear un metodo que aumente la experiencia en 10 la experiencia update xp 
// crear un metodo que muestre la experiencia get xp
//   = > 100 sube 1 nivel updateLevel
/* 
  1. agregar una propiedad mas , experiencia o xp
  2. crear metodo que aumente en 10 la experiencia updateXp
  3. crear otro metodo que si la experiencia del personaje
  = > 100 sube 1 nivel updateLevel


*/

Character.prototype.updateXp = function () {
    this.xp += 10;
    console.log(`${this.name} ganó 10 XP. Total XP: ${this.xp}`);
    Character.prototype.updateLevel = function () {
    if (this.xp >= 100) {
        this.level += 1;
        this.xp = 0;
        console.log(`${this.name} subió al nivel ${this.level}!`);
    } else {
        console.log(`${this.name} necesita más XP para subir de nivel.`);
    }
};
};
Character.prototype.getXp = function () {
    return this.xp;
};







console.log(`${warrior.name} está en nivel ${warrior.level} con ${warrior.xp} XP.`);


warrior.updateXp(); 
warrior.updateLevel(); 
console.log(`${warrior.name} ahora está en nivel ${warrior.level} con ${warrior.xp} XP.`);


String.prototype.getInitials = function() {
    // este caso this apunta a la cadena donde se usa el metodo

   const cadenaArr = this.split(" "); 
   const inicialesArr = cadenaArr.map((cadena) => cadena.charAt(0)  .toUpperCase());
   return inicialesArr.join("").toUpperCase();
}
console.log("Erick Romo".getInitials()); 
console.log("Erick rodriguez Romo".getInitials());// "ER"

"Erick Romo".getInitials(); // "    