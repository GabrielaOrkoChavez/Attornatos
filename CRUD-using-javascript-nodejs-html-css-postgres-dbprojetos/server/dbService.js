const { Pool } = require('pg');
const dotenv = require('dotenv');
let instance = null;
dotenv.config();

const pool = new Pool({
  host: process.env.HOST,
  user: process.env.USER,
  password: process.env.PASSWORD,
  database: process.env.DATABASE,
  port: process.env.DB_PORT,
});

pool.connect(err => {
  if (err) {
    console.log("CONNECTION ERROR. ERROR MESSAGE: ", err.message);
  } else {
    console.log("Connected to PostgreSQL database");
  }
});



  
  async function getAllData() {
    try {
      const sql = "SELECT * FROM client;";
      const result = await pool.query(sql);
      
      return result.rows;
    } catch (error) {
      console.log(error);
    }
  }

  
  async function insertNewName(dados) {
    try {
      const dateAdded = new Date();
      
      const sql = "INSERT INTO client (oab, cliente, status, numeroprocesso, dataabertura) VALUES ($1, $2, $3, $4, $5) RETURNING *;";
      const values = [dados.oab, dados.cliente, dados.status, dados.numeroprocesso, dados.dataabertura]
      
      const result = await pool.query(sql, values);
      console.log("Checando resultado ====>>>>> ", result.rows[0]);
      
      const oab = result.rows[0].oab;
      const cliente = result.rows[0].cliente;
      const  status = result.rows[0].status;      
      const numeroprocesso = result.rows[0].numeroprocesso;
      const dataabertura = result.rows[0].dataabertura;
    
      return {
        oab: oab,
        cliente: cliente,
        status: status,
        numeroprocesso: numeroprocesso,
        dataabertura: dataabertura
      };
    } catch (error) {
      console.log(error);
    }
  }

  
  async function deleteRowById(id) {
    try {
      id = parseInt(id, 10);
      const sql = "DELETE FROM client WHERE oab = $1;";
      const result = await pool.query(sql, [id]);
      return result.rowCount === 1;
    } catch (error) {
      console.log(error);
      return false;
    }
  }

  async function updateNameById(dados) {
    console.log("dados dados dados dados ===>>>>>> ", dados);
    
    try {
      const sql = "UPDATE client SET  cliente=$2, status=$3, numeroprocesso=$4, dataabertura=$5 WHERE oab = $1;";
      const values = [dados.oab, dados.cliente, dados.status, dados.numeroprocesso, dados.dataabertura]

      const result = await pool.query(sql, values);
      return result.rowCount === 1;
    } catch (error) {
      console.log(error);
      return false;
    }
  }

  async function searchByName(name) {
    try {
      const sql = "SELECT * FROM client WHERE cliente = $1;";
      const result = await pool.query(sql, [name]);
      return result.rows;
    } catch (error) {
      console.log(error);
    }
  }

module.exports = {
  getAllData,
  insertNewName,
  deleteRowById,
  updateNameById,
  searchByName

}
