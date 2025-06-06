const express = require("express");
const cors = require("cors");
const categoriasmockRouter = require("./routes/categoriasmock");
const inicializarBase = require("./models/inicializarBase");  // inicializar base de datos
const articulosRouter = require("./routes/articulos");
const categoriasRouter = require("./routes/categorias");
const seguridadRouter = require("./routes/seguridad");
const usuariosRouter = require("./routes/usuarios");

// crear servidor
const app = express();

app.use(express.json()); // para poder leer json en el body

// configurar servidor
app.use(
  cors({
    origin: "*", // origin: 'https://dds-frontend.azurewebsites.net'
  })
);

// routers
app.use(categoriasmockRouter);
app.use(categoriasRouter);
app.use(articulosRouter);
app.use(seguridadRouter);
app.use(usuariosRouter);

// controlar ruta
app.get("/", (req, res) => {
  res.send("Backend inicial dds-backend!");
});

// levantar servidor
const port = 3000;

app.locals.fechaInicio = new Date();  // fecha y hora inicio de aplicación
if (require.main === module) {   // si no es llamado por otro módulo, es decir, si es el módulo principal -> levantamos el servidor
  inicializarBase().then(() => {
    app.listen(port, () => {
      console.log(`sitio escuchando en el puerto ${port}`);
    });
  });
}

module.exports = app; // para testing


