const prompt = require("prompt-sync")();

const menu = [
    {
        nombre: "solomito",
        precio: 60000,
        categoria: "Fuerte",
        disponible: true
    },
    {
        nombre: "churasco",
        precio: 55000,
        categoria: "Fuerte",
        disponible: false
    },
    {
        nombre: "hamburguesa",
        precio: 30000,
        categoria: "Fuerte",
        disponible: true
    },
    {
        nombre: "costichic",
        precio: 60000,
        categoria: "Fuerte",
        disponible: false
    },
    {
        nombre: "agua",
        precio: 10000,
        categoria: "bebida",
        disponible: true
    },
    {
        nombre: "gaseosa",
        precio: 12000,
        categoria: "bebida",
        disponible: false
    },
    {
        nombre: "coctel",
        precio: 25000,
        categoria: "bebida",
        disponible: true
    },
    {
        nombre: "café",
        precio: 2500,
        categoria: "bebida",
        disponible: false
    },

    {
        nombre: "tres leches",
        precio: 5000,
        categoria: "postre",
        disponible: true
    },
    {
        nombre: "leche asada",
        precio: 8000,
        categoria: "postre",
        disponible: false
    },
    {
        nombre: "brevas",
        precio: 6000,
        categoria: "postre",
        disponible: true
    },
    {
        nombre: "bocadillo",
        precio: 6000,
        categoria: "postre",
        disponible: false
    },
];

function mostrarMenu(menu) {
    for (let i = 0; i < menu.length; i++) {
        console.log(menu[i].nombre, menu[i].precio);
    }
}
mostrarMenu(menu);

function soloDisponibles(menu) {
    const disponibles = [];
    for (let i = 0; i < menu.length; i++) {
        if (menu[i].disponible === true) {
            disponibles.push(menu[i]);
        }
    }
    return disponibles;
}

const platos = soloDisponibles(menu);

console.log(platos);

const pedido = [];


pedido.push(menu[1]);
pedido.push(menu[8]);
pedido.push(menu[4]);

console.log("Pedido inicial:");
console.log(pedido);

const eliminado = pedido.pop();

console.log("Plato eliminado:");
console.log(eliminado.nombre);

console.log("Pedido final:");

for (let i = 0; i < pedido.length; i++) {
    console.log(pedido[i].nombre, pedido[i].precio);
}
function calcularCuenta(pedido) {

    let subtotal = 0;
    for (let i = 0; i < pedido.length; i++) {
        subtotal = subtotal + pedido[i].precio;
    }
    let iva = subtotal * 0.19;
    let total = subtotal + iva;

    return total;
}

const opcion = prompt("¿Qué número de plato desea? ");
const numeroPlato = Number(opcion) - 1;

pedido.push(menu[numeroPlato]);

const totalCuenta = calcularCuenta(pedido);
console.log("total cuenta IVA incluido: ", totalCuenta);


