const mysql = require("mysql2");

const conexion = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "Jhve10.",
    database: "supermercado"
})

conexion.connect((err) =>{
    if(err) {
        console.error("error en la conexion a la base de datos", err)

    }
    console.log("conectado a la base de datos")
})

module.exports= conexion;