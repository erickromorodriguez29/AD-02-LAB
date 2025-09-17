/*funcion constructora permite crear objetos de tipo PersonalInformation */
function PersonalInformation(name,lastName,favoriteAnimals)
{
    this.name = name;
    this.lastName = lastName;
    this.favoriteAnimals = favoriteAnimals;
}

const erick = new PersonalInformation("Erick","Romo",["Dog","Cat"]);
const josue = new PersonalInformation("Josue","Perez",["Dog","Cat","Fish"]);
console.log(erick);
console.log(josue);
/*crear funcion constructora de una pedido va a resivir los parametros
1 nombre quien hizo el pedido
producto que fue medido, fecha, direccion a llegar el pedido
crear 3 objetos diferentes  */
function Pedido(name, product, date, address) {
    this.name = name;
    this.product = product;
    this.date = date;
    this.address = address;
}

const pedido1 = new Pedido("Erick", "Pizza", "2023-09-15", "Calle Falsa 123");
const pedido2 = new Pedido("Josue", "Sushi", "2023-09-16", "Avenida Siempre Viva 742");
const pedido3 = new Pedido("Maria", "Tacos", "2023-09-17", "Boulevard de los Sueños 456");

console.log(pedido1);
console.log(pedido2);
console.log(pedido3);

