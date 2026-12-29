const express = require("express");
const cors = require("cors");

const app = express();
const PORTA = 3001;

app.use(cors());
app.use(express.json());

// Os chamados ficam em memória: a lista volta a ficar vazia quando o servidor reinicia.
const chamados = [];
let proximoId = 1;

app.get("/chamados", (req, res) => {
  res.json(chamados);
});

app.post("/chamados", (req, res) => {
  const titulo = req.body?.titulo;

  if (typeof titulo !== "string" || !titulo.trim()) {
    return res.status(400).json({ erro: "O campo titulo é obrigatório." });
  }

  const chamado = { id: proximoId++, titulo: titulo.trim(), status: "Aberto" };
  chamados.push(chamado);

  res.status(201).json(chamado);
});

app.listen(PORTA, () => {
  console.log(`Servidor disponível em http://localhost:${PORTA}`);
});
