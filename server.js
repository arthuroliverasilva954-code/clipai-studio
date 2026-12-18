 
const express = require('express');
const cors = require('cors');
const multer = require('multer');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3000;

const uploadDir = path.join(__dirname, 'uploads');

if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const upload = multer({
  dest: uploadDir,
  limits: { fileSize: 500 * 1024 * 1024 }
});

// CONFIGURAÇÃO KICK
const KICK_CLIENT_ID = process.env.KICK_CLIENT_ID;
const KICK_CLIENT_SECRET = process.env.KICK_CLIENT_SECRET;
const KICK_REDIRECT_URI = process.env.KICK_REDIRECT_URI;

const KICK_AUTHORIZE_URL = 'https://id.kick.com/oauth/authorize';
const KICK_TOKEN_URL = 'https://id.kick.com/oauth/token';

// Sessões temporárias de autenticação
const oauthSessions = new Map();

// Tokens mantidos apenas durante a execução do servidor
let kickTokens = null;

// IDENTIFICAR PLATAFORMA
function identificarPlataforma(url) {
  try {
    const host = new URL(url).hostname.toLowerCase();

    if (host === 'kick.com' || host.endsWith('.kick.com')) return 'Kick';

    if (
      host === 'youtube.com' ||
      host.endsWith('.youtube.com') ||
      host === 'youtu.be'
    ) return 'YouTube';

    if (
      host === 'twitch.tv' ||
      host.endsWith('.twitch.tv')
    ) return 'Twitch';

    return null;
  } catch {
    return null;
  }
}

// PÁGINA INICIAL
app.get('/', (req, res) => {
  res.json({
    nome: 'ClipAI Studio',
    status: 'Servidor funcionando!'
  });
});

// STATUS DO SERVIDOR
app.get('/api/status', (req, res) => {
  res.json({
    online: true,
    kickConfigurada: Boolean(
      KICK_CLIENT_ID &&
      KICK_CLIENT_SECRET &&
      KICK_REDIRECT_URI
    ),
    kickConectada: Boolean(kickTokens)
  });
});

// INICIAR AUTORIZAÇÃO KICK
app.get('/auth/kick', (req, res) => {
  if (
    !KICK_CLIENT_ID ||
    !KICK_CLIENT_SECRET ||
    !KICK_REDIRECT_URI
  ) {
    return res.status(500).send(
      'Configure as credenciais da Kick no Render.'
    );
  }

  const state = crypto.randomBytes(32).toString('hex');

  const verifier = crypto.randomBytes(32).toString('base64url');

  const challenge = crypto
    .createHash('sha256')
    .update(verifier)
    .digest('base64url');

  oauthSessions.set(state, {
    verifier,
    createdAt: Date.now()
  });

  const params = new URLSearchParams({
    client_id: KICK_CLIENT_ID,
    response_type: 'code',
    redirect_uri: KICK_REDIRECT_URI,
    scope: 'user:read channel:read',
    state,
    code_challenge: challenge,
    code_challenge_method: 'S256'
  });

  res.redirect(`${KICK_AUTHORIZE_URL}?${params.toString()}`);
});

// RETORNO DA AUTORIZAÇÃO KICK
app.get('/auth/kick/callback', async (req, res) => {
  try {
    const { code, state, error } = req.query;

    if (error) {
      return res.status(400).send(
        'Autorização não concluída: ' + String(error)
      );
    }

    if (!code || !state || typeof state !== 'string') {
      return res.status(400).send(
        'Código ou estado de autorização ausente.'
      );
    }

    const session = oauthSessions.get(state);

    if (!session) {
      return res.status(400).send(
        'Sessão inválida ou expirada. Tente conectar novamente.'
      );
    }

    oauthSessions.delete(state);

    if (Date.now() - session.createdAt > 10 * 60 * 1000) {
      return res.status(400).send(
        'Autorização expirada. Tente novamente.'
      );
    }

    const body = new URLSearchParams({
      grant_type: 'authorization_code',
      client_id: KICK_CLIENT_ID,
      client_secret: KICK_CLIENT_SECRET,
      redirect_uri: KICK_REDIRECT_URI,
      code: String(code),
      code_verifier: session.verifier
    });

    const resposta = await fetch(KICK_TOKEN_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded'
      },
      body
    });

    const resultado = await resposta.json();

    if (!resposta.ok || !resultado.access_token) {
      console.error('Falha na autorização Kick:', resultado.error || resposta.status);

      return res.status(400).send(
        'Não foi possível concluir a conexão com a Kick. Verifique a configuração e tente novamente.'
      );
    }

    kickTokens = {
      access_token: resultado.access_token,
      refresh_token: resultado.refresh_token,
      expires_in: resultado.expires_in,
      created_at: Date.now()
    };

    res.send(`
      <!DOCTYPE html>
      <html lang="pt-BR">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <title>Kick conectada</title>
      </head>
      <body style="background:#080b14;color:white;font-family:Arial;text-align:center;padding:60px 20px">
        <h1 style="color:#34d399">Kick conectada!</h1>
        <p>Sua autorização foi concluída com sucesso.</p>
        <p>Você já pode voltar ao ClipAI Studio.</p>
      </body>
      </html>
    `);

  } catch (erro) {
    console.error('Erro OAuth Kick:', erro.message);

    res.status(500).send(
      'Erro interno durante a conexão com a Kick.'
    );
  }
});

// VERIFICAR CONEXÃO KICK
app.get('/api/kick/status', (req, res) => {
  res.json({
    conectada: Boolean(kickTokens),
    mensagem: kickTokens
      ? 'Conta Kick autorizada nesta sessão do servidor.'
      : 'Conta Kick ainda não conectada.'
  });
});

// VERIFICAR LINK
app.post('/api/verificar-link', (req, res) => {
  const { url } = req.body;

  if (!url) {
    return res.status(400).json({
      erro: 'Informe um link.'
    });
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
    mensagem: plataforma === 'Kick'
      ? 'Link Kick reconhecido. A autorização da conta não significa que o download da gravação esteja disponível.'
      : 'Link reconhecido. A importação depende de uma integração autorizada.'
  });
});

// RECEBER VÍDEOS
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

// LIMPAR SESSÕES EXPIRADAS
setInterval(() => {
  const limite = Date.now() - 10 * 60 * 1000;

  for (const [state, session] of oauthSessions.entries()) {
    if (session.createdAt < limite) {
      oauthSessions.delete(state);
    }
  }
}, 60 * 1000).unref();

// INICIAR SERVIDOR
app.listen(PORT, '0.0.0.0', () => {
  console.log(`ClipAI Studio rodando na porta ${PORT}`);
});
