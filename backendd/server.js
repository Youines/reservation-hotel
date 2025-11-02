require('dotenv').config();
const express = require('express');
const cors = require('cors');
const pool = require('./database');

const app = express();
const PORT = process.env.PORT || 5000;

// CONNEXTION DATABASE TEST
pool.getConnection((err, conn) => {
  if (err) {
    console.error('❌ Erreur de connexion à la base de données :', err.message);
  } else {
    console.log('✅ Connecté à la base de données MySQL.');
    conn.release();
  }
});


app.use(cors());
app.use(express.json());


app.listen(PORT, () => {
  console.log(`✅ Serveur Express lancé sur http://localhost:${PORT}`);
});