let carrito = 0;

const productos = [
    {
        nombre: "Zapatillas",
        precio: 60000,
        imagen: "img/zapatillas.jpeg"

    },
    {
        nombre: "Polera",
        precio: 30000,
        imagen: "img/polera.jpeg"
    },
    {
        nombre: "Gorro",
        precio: 10000,
        imagen: "img/gorro.jpeg"
    }
];

const contenedor = document.getElementById("productos");

productos.forEach(producto => {
    contenedor.innerHTML += `
    <div class="col-md-4">
      <div class="card">
        <img src="${producto.imagen}" class="card-img-top">
        <div class="card-body">
          <h5>${producto.nombre}</h5>
          <p>$${producto.precio}</p>
          <button class="btn btn-primary w-100" onclick="agregar()">
               🛒 Agregar al carrito
           </button>
          </button>
        </div>
      </div>
    </div>
  `;
});

function agregar() {
    carrito++;
    document.getElementById("contador").innerText = carrito;
}