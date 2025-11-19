const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.json());

app.use(express.urlencoded({ extended: true }));

let ultimoRegistro = null;

// Rota POST /api/registro
app.post("/api/registro", (req, res) => {
  const dados = req.body;

  if (!dados) {
    return res.status(400).json({ error: "Corpo da requisição vazio" });
  }

  ultimoRegistro = dados;

  res.status(200).json({
    message: "Registro recebido com sucesso",
    dados: ultimoRegistro
  });
});

// Rota GET /api/ultimo
app.get("/api/ultimo", (req, res) => {
  if (!ultimoRegistro) {
    return res.status(404).json({ error: "Nenhum registro encontrado" });
  }

  res.status(200).json(ultimoRegistro);
});

app.listen(PORT, () => {
  console.log(`Servidor a correr em http://localhost:${PORT}`);
});