const productos = require("../models/productModel");

let carrito = [];

const home = (req, res) => {

    res.render("index", {
        productos,
        carrito
    });

};
// BUSCADOR
const search = (req, res) => {

    const query = (req.query.q || "").toLowerCase();

    const resultados = productos.filter(p =>
        p.nombre.toLowerCase().includes(query)
    );

    res.render("index", {
        productos: resultados,
        carrito
    });

};

// LISTADO
const products = (req, res) => {

    res.render("index", {
        productos,
        carrito
    });

};

// DETALLE
const detail = (req, res) => {

    const producto = productos.find(
        p => p.id == req.params.id
    );

    if (!producto) {

        const sugeridos = productos
            .sort(() => 0.5 - Math.random())
            .slice(0, 4);

        return res.status(404).render("error", {
            mensaje: "Producto no encontrado",
            sugeridos
        });
    }

    const relacionados = productos
        .filter(p =>
            p.categoria === producto.categoria &&
            p.id != producto.id
        )
        .slice(0, 4);

    res.render("products", {
        producto,
        relacionados,
        carrito
    });

};

// AGREGAR AL CARRITO
const addCart = (req, res) => {

    const id = parseInt(req.params.id);

    const producto = productos.find(
        p => p.id === id
    );

    if (!producto) {
        return res.redirect("/products");
    }

    const existente = carrito.find(
        p => p.id === id
    );

    if (existente) {
        existente.cantidad++;
    } else {
        carrito.push({
            ...producto,
            cantidad: 1
        });
    }

    res.redirect("/cart");
};

const carritoView = (req, res) => {

    res.render("cart", {
        carrito,
        productos
    });

};

const checkout = (req, res) => {

    res.render("checkout");

};

const login = (req, res) => {

    res.render("login");

};

const register = (req, res) => {

    res.render("register");

};

const error = (req, res) => {

    const producto = productos.find(p => p.id == req.params.id);

    if (!producto) {
        return res.render("error", {
            mensaje: "Este producto no está disponible",
            sugeridos: productos.slice(0, 2)
        });
    }

    res.render("detalle", { producto });

};

const sugeridos = (req, res) => {

  const sugeridos = productos
    .sort(() => 0.5 - Math.random())
    .slice(0, 2);

  res.status(404).render("error", {
    mensaje: "La página no existe",
    sugeridos
  });
};

module.exports = {
    home,
    carritoView,
    checkout,
    login,
    register,
    search,
    products,
    detail,
    addCart,
    error,
    sugeridos
};