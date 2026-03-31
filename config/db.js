import pg from "pg"

const {Pool} = pg

const pool = new Pool ({
    user: "postgres",
    host: "localhost",
    database: "geren_estoque",
    password: "wcc@2023",
    port: 5432
});

pool.connect()
.then(() => console.log("conectado com o banco"))
.catch((err) => console.error("falha na conexão", err));

module.exports = pool;