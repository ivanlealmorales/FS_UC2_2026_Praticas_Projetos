const express = require("express");
const cors = require("cors");
const multer = require("multer");
const path = require("path");
const fs = require("fs");

const app = express();

const PORTA = 3001;


// ==========================================
// CONFIGURAÇÕES GERAIS
// ==========================================

app.use(cors());

app.use(express.json());


// ==========================================
// PASTA DE IMAGENS
// ==========================================

const pastaImagens = path.join(
  __dirname,
  "imagens"
);


// Cria a pasta caso ela não exista

if (!fs.existsSync(pastaImagens)) {

  fs.mkdirSync(
    pastaImagens,
    {
      recursive: true
    }
  );

}


// ==========================================
// CONFIGURAÇÃO DO MULTER
// ==========================================

const storage = multer.diskStorage({

  destination: function (req, file, cb) {

    cb(
      null,
      pastaImagens
    );

  },


  filename: function (req, file, cb) {

    const nomeUnico =
      Date.now() +
      "-" +
      file.originalname;

    cb(
      null,
      nomeUnico
    );

  }

});


const upload = multer({

  storage: storage

});


// ==========================================
// DISPONIBILIZAR AS IMAGENS
// ==========================================

app.use(
  "/imagens",
  express.static(pastaImagens)
);


// ==========================================
// ROTA INICIAL
// ==========================================

app.get(
  "/",
  (req, res) => {

    res.send(
      "Backend de imagens funcionando!"
    );

  }
);


// ==========================================
// LISTAR TODAS AS IMAGENS
// ==========================================

app.get(
  "/api/imagens",

  (req, res) => {

    fs.readdir(
      pastaImagens,

      (erro, arquivos) => {

        if (erro) {

          return res
            .status(500)
            .json({

              erro:
                "Erro ao buscar imagens"

            });

        }


        const imagens =
          arquivos.map(

            (arquivo) => {

              return {

                nome: arquivo,

                url:
                  `http://localhost:${PORTA}/imagens/${arquivo}`

              };

            }

          );


        res.json(
          imagens
        );

      }

    );

  }
);


// ==========================================
// FAZER UPLOAD DE UMA IMAGEM
// ==========================================

app.post(
  "/api/upload",

  upload.single(
    "imagem"
  ),

  (req, res) => {

    if (!req.file) {

      return res
        .status(400)
        .json({

          erro:
            "Nenhuma imagem foi enviada"

        });

    }


    res.json({

      mensagem:
        "Imagem enviada com sucesso!",

      nome:
        req.file.filename,

      url:
        `http://localhost:${PORTA}/imagens/${req.file.filename}`

    });

  }
);


// ==========================================
// INICIAR SERVIDOR
// ==========================================

app.listen(
  PORTA,

  () => {

    console.log(
      "=================================="
    );

    console.log(
      "BACKEND FUNCIONANDO!"
    );

    console.log(
      `http://localhost:${PORTA}`
    );

    console.log(
      "=================================="
    );

  }

);