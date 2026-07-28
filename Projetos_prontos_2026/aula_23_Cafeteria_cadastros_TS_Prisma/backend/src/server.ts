import express from "express";
import cors from "cors";
import router from "./routes";
import path from "path";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/", router);

const PORT = 3001;

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});

app.use("/imagens", express.static(path.resolve(__dirname, "../imagens")));
