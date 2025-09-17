const tienda = {
    stock: 100,
    getstok: function() {
        return this.stock;
    }
}
// si no pongo parentecis en un metoo no se ejecuta
// definicion de la funcion como se escribio
console.log(tienda.stock);
console.log(tienda.getstok());  
//funcion constructora

function gato(name,age,color)
{
    this.name = name;
    this.age = age;
    this.color = color;
}   

gatoDeMaria = new gato("pelusa",2,"blanco");
console.log(gatoDeMaria);
console.log(gatoDeMaria.name);
console.log(gatoDeMaria["name"]);

//destructuring la llave devera llamarce igual que la propiedad del objeto
const {name,age,color} = gatoDeMaria;
// lo de arriba seria igual a 
const color2 = gatoDeMaria.color;
const age2 = gatoDeMaria.age;
console.log(color);
console.log(age);