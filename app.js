const express = require("express"); 
const dbconnect = require("./config"); 
const ModelUser = require("./models"); 
const app = express(); 

const router = express.Router(); 

// CREATE - Crear un nuevo usuario
router.post('/', async (req, res) => { 
    try {
        const body = req.body; 
        const respuesta = await ModelUser.create(body);
        res.status(201).send(respuesta);
    } catch (error) {
        res.status(500).send({ error: "Error al crear usuario", details: error });
    }
});

// READ - Obtener todos los usuarios
router.get('/', async (req, res) => {
    try {
        const usuarios = await ModelUser.find();
        res.send(usuarios);
    } catch (error) {
        res.status(500).send({ error: "Error al obtener usuarios", details: error });
    }
});

// READ - Obtener un usuario por ID
router.get('/:id', async (req, res) => {
    try {
        const usuario = await ModelUser.findById(req.params.id);
        if (!usuario) return res.status(404).send({ error: "Usuario no encontrado" });
        res.send(usuario);
    } catch (error) {
        res.status(500).send({ error: "Error al obtener usuario", details: error });
    }
});

// UPDATE - Actualizar un usuario por ID
router.put('/:id', async (req, res) => {
    try {
        const usuarioActualizado = await ModelUser.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true } // Para que retorne el usuario actualizado
        );
        if (!usuarioActualizado) return res.status(404).send({ error: "Usuario no encontrado" });
        res.send(usuarioActualizado);
    } catch (error) {
        res.status(500).send({ error: "Error al actualizar usuario", details: error });
    }
});

// DELETE - Eliminar un usuario por ID
router.delete('/:id', async (req, res) => {
    try {
        const usuarioEliminado = await ModelUser.findByIdAndDelete(req.params.id);
        if (!usuarioEliminado) return res.status(404).send({ error: "Usuario no encontrado" });
        res.send({ mensaje: "Usuario eliminado correctamente" });
    } catch (error) {
        res.status(500).send({ error: "Error al eliminar usuario", details: error });
    }
});

app.use(express.json()); 
app.use(router); 

app.listen(3005, () => { 
    console.log("El servidor está en el puerto 3005");
});

dbconnect();
