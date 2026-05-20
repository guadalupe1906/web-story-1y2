
// Importaciones
const express = require('express');

const path = require('path');

const app = express();

const productRoutes = require('./src/routes/productRoute');

app.use("/", productRoutes);
app.use(express.static('public'));
app.use(express.urlencoded({ extended: true })); 
    
  
// Configuración EJS
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'src/views/pages'));

// Middleware para manejar datos de formularios

app.use(express.urlencoded({ extended: true }));

// Server
app.listen(3001, () => {
  console.log("Server is Ready! 🫡");
});



