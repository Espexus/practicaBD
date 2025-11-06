const express = require("express");
const cors = require("cors");
const db = require("./bd")

const app = express();
app.use(cors());
app.use(express.json());

//tengo la primera de mis consultas vamos a experimentarla ahora a ver si funciona bien
app.get("/api/usuarios", (req, res) => {
    db.query("SELECT * FROM usuarios", (err, resultado)=> {
        if(err){
            return res.status(500).json({error: "hubo un error en la consulta"})
        }
        res.json(resultado)
    });
})

app.listen(3000, ()=>{
    console.log("servidor corriendo en el puerto 3000, http://localhost:3000")
})