const express = require("express");
const app = express();

app.use(express.json());

app.post("/efibank/callback", (req, res) => {
  console.log("Webhook recebido:", req.body);
  res.status(200).send("OK");
});

const PORT = process.env.PORT || 10000;
app.listen(PORT, () => console.log("Servidor rodando"));
