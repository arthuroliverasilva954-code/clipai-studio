
const express = require('express');
const cors = require('cors');
const multer = require('multer');
const fs = require('fs');
const path = require('path');

const app = express();

app.use(cors());
app.use(express.json());

const uploadDir = path.join(__dirname, 'uploads');

if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir);
}

const upload = multer({
  dest: uploadDir,
  limits: { fileSize: 500 * 1024 * 1024 }
});

function identificarPlataforma(url) {
  try {
    const host = new URL(url).hostname.toLowerCase();

    if (host === 'kick.com' || host.endsWith('.kick.com')) return 'Kick';
    if (host === 'youtube.com' || host.endsWith('.youtube.com') || host === 'youtu.be') return 'YouTube';
    if (host === 'twitch.tv' || host.endsWith('.twitch.tv')) return 'Twitch';

    return null;
  } catch {
    return null;
  }
}

app.get('/', (req, res) => {
  res.json({
    nome: 'ClipAI Studio',
    status: 'Servidor funcionando!'
  });
});

app.get('/api/status', (req, res) => {
  res.json({ online: true });
});

app.post('/api/verificar-link', (req, res) => {
  const { url } = req.body;

  if (!url) {
    return res.status(400).json({ erro: 'Informe um link.' });
  }

  const plataforma = identificarPlataforma(url);

  if (!plataforma) {
    return res.status(400).json({
      erro: 'Plataforma não reconhecida.'
    });
  }

  res.json({
    sucesso: true,
    plataforma,
    mensagem: 'Link reconhecido. O vídeo ainda precisa ser obtido por uma integração autorizada.'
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
