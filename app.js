const express = require("express");
const app = express();
const mysql = require('./mysql');

app.use(express.json());

app.get('/ver', (req, res) => {
  const sql = "SELECT * FROM pontuacao";

  mysql.query(sql, (err, results) => {
    if (err) {
      return res.status(500).json({ erro: err });
    }

    res.json(results);
  });
});

app.post('/postar', (req, res) => {
    const { nome_pista, nome_equipe, total_voltas, tempo_ultima_volta, velocidade_media, posicao } = req.body;

    const sql = "INSERT INTO pontuacao (nome_pista, nome_equipe, total_voltas, tempo_ultima_volta, velocidade_media, posicao) VALUES (?, ?, ?, ?, ?, ?)";

    mysql.query(sql, [nome_pista, nome_equipe, total_voltas, tempo_ultima_volta, velocidade_media, posicao], (err, result) => {
        if (err) {
            return res.status(500).json({ erro: err });
        }

        res.json({
            mensagem: "Pontuação criada com sucesso",
            id: result.insertId
        });
    });
});


module.exports = app;