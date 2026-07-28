import multer from "multer";
import path from "path";
import fs from "fs";

const pastaUploads = path.resolve(__dirname, "../../imagens");

if (!fs.existsSync(pastaUploads)) {
  fs.mkdirSync(pastaUploads, { recursive: true });
}

export const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, pastaUploads);
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    const nomeArquivo = Date.now() + "-" + Math.round(Math.random() * 1e9) + ext;
    cb(null, nomeArquivo);
  },
});

export const upload = multer({ storage });
