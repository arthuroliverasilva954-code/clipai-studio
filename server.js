
const express = require('express');
const cors = require('cors');
const multer = require('multer');

const app = express();

app.use(cors());
app.use(express.json());

const upload = multer({
  dest: 'uploads/',
  limits: { fileSize: 500 * 1024 * 1024 }
});

app.get('/', (req, res) => {
  res.json({
    nome: 'ClipAI Studio',
    status: 'Servidor funcionando!'
  });
});

app.get('/api/status', (req, res) => {
  res.json({
    online: true,
    mensagem: 'ClipAI Studio conectado!'
  });
});

app.post('/api/upload', upload.single('video'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({
      erro: 'Nenhum vídeo enviado.'
    });
  }

  res.json({
    sucesso: true,
    arquivo: req.file.originalname,
    mensagem: 'Vídeo recebido pelo servidor!'
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, '0.0.0.0', () => {
  console.log(`ClipAI Studio rodando na porta ${PORT}`);
});
