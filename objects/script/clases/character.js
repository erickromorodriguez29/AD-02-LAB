class Character {
    name;
    power;
    level;
    xp;

    constructor(name, power, level, xp) {
        this.name = name;
        this.power = power;
        this.level = level;
        this.xp = xp;
    }   

    damage() {
        return `De acuerdo con su poder de ${this.power}, el personaje ${this.name} puede hacer $${this.power * 0.15} de daño.`;
    }

    xpUpdate() {
        this.xp += 10;
        return this.levelUpdate();
    }

    levelUpdate() {
        if (this.xp >= 100) {
            this.level++;
            this.xp -= 100;
            return `${this.name} ha alcanzado 100 puntos de experiencia y subió al nivel ${this.level}!`;
        } else {
            return `${this.name} tiene ${this.xp} XP y necesita más para subir de nivel.`;
        }
    }
}

// Ejemplo de uso:
const hero = new Character("Superman", 150, 1, 90);
console.log(hero.damage());
console.log(hero.xpUpdate()); // Suma 10 XP → 100 XP total → sube de nivel
console.log(hero.xpUpdate()); // Suma 10 XP → 10 XP restant


const v = new Character("Batman", 120, 1, 50);
const luffy = new Character("Wonder Woman", 130, 1, 80);
console.log(v);
console.log(luffy);

for (let i = 0; i < 6; i++) {
    console.log(v.xpUpdate());
}