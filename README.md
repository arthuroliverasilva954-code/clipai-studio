# clipai-studio
Plataforma de criação automática de cortes com IA.
<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>ClipAI Studio — Central de cortes</title>
<style>
:root{--bg:#090b12;--panel:#111521;--panel2:#171d2b;--line:#252d40;--muted:#929bb0;--text:#f4f6fb;--purple:#8b5cf6;--cyan:#22d3ee;--green:#34d399}
*{box-sizing:border-box}body{margin:0;background:radial-gradient(circle at 80% 0%,#201744 0,transparent 30%),var(--bg);color:var(--text);font:15px Inter,system-ui,Segoe UI,Arial,sans-serif}
button,input,select{font:inherit}button{cursor:pointer;border:0;border-radius:10px;padding:11px 16px;font-weight:700;color:white;background:linear-gradient(110deg,var(--purple),#6d5dfc)}button:disabled{opacity:.5;cursor:not-allowed}
.app{display:grid;grid-template-columns:245px 1fr;min-height:100vh}.side{border-right:1px solid var(--line);padding:25px 17px;background:#0c0f18}.brand{display:flex;align-items:center;gap:10px;font-size:19px;font-weight:850;margin:0 8px 35px}.logo{width:35px;height:35px;border-radius:11px;background:linear-gradient(135deg,#a78bfa,#22d3ee);display:grid;place-items:center;color:#090b12;font-weight:900}.navlabel{font-size:11px;letter-spacing:1.5px;color:#68738a;margin:25px 10px 9px}.nav a{display:flex;gap:12px;padding:12px;border-radius:10px;color:#aab3c7;text-decoration:none;margin:3px 0}.nav a.active,.nav a:hover{background:#1c2032;color:white}.sidefoot{position:absolute;bottom:20px;color:#68738a;font-size:12px;line-height:1.6}
main{padding:32px clamp(18px,4vw,55px);max-width:1500px;width:100%;margin:auto}.top{display:flex;justify-content:space-between;align-items:center;margin-bottom:30px;gap:15px}.eyebrow{color:#a78bfa;font-size:12px;font-weight:800;letter-spacing:1.8px;text-transform:uppercase}.top h1{font-size:30px;margin:7px 0}.sub{color:var(--muted);margin:0}.avatar{width:40px;height:40px;border-radius:50%;display:grid;place-items:center;background:#292442;border:1px solid #55418c;font-weight:800}
.grid{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(280px,.7fr);gap:18px}.card{background:linear-gradient(145deg,#141a28,#101521);border:1px solid var(--line);border-radius:17px;padding:22px;box-shadow:0 12px 35px #0002}.card h2{font-size:17px;margin:0 0 7px}.desc{color:var(--muted);font-size:13px;margin:0 0 20px}.tabs{display:flex;gap:8px;margin:17px 0}.tab{background:#1a2030;color:#aab3c7;padding:9px 13px;border:1px solid var(--line)}.tab.active{background:#302451;color:#fff;border-color:#7251c4}.field{width:100%;padding:13px 14px;border-radius:10px;border:1px solid #30394e;background:#0b101a;color:white;outline:none}.field:focus{border-color:var(--purple)}.row{display:flex;gap:10px}.row .field{flex:1}.drop{margin-top:13px;border:1px dashed #4b5570;border-radius:13px;padding:25px;text-align:center;background:#0d1320;transition:.2s}.drop.drag{border-color:var(--cyan);background:#10202a}.drop strong{display:block;margin:9px 0 5px}.drop small{color:var(--muted)}.drop input{display:none}.uploadbtn{display:inline-block;margin-top:13px;background:#252d40;padding:9px 13px;border-radius:9px;cursor:pointer;font-weight:700}.platforms{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px}.pill{font-size:12px;color:#c5ccda;border:1px solid #30394e;padding:7px 10px;border-radius:20px;background:#151c29}.hint{font-size:12px;color:#818ba1;line-height:1.5;margin-top:13px}.settings{display:grid;gap:14px}.setting label{display:block;color:#b7c0d2;font-size:12px;margin-bottom:7px}.setting select{width:100%;padding:11px;background:#0b101a;color:white;border:1px solid #30394e;border-radius:9px}.wide{width:100%;margin-top:17px}.status{display:none;margin-top:15px;padding:12px;border-radius:10px;background:#12251f;color:#9ce9c8;font-size:13px}.status.show{display:block}.results{margin-top:22px}.resultshead{display:flex;justify-content:space-between;align-items:center;margin-bottom:13px}.cliplist{display:grid;grid-template-columns:repeat(3,1fr);gap:13px}.clip{background:#121927;border:1px solid var(--line);border-radius:13px;overflow:hidden}.thumb{height:125px;background:linear-gradient(135deg,#25204a,#124052);display:grid;place-items:center;font-size:35px;position:relative}.time{position:absolute;right:9px;bottom:8px;background:#05070bdc;padding:4px 7px;border-radius:5px;font-size:11px}.clipbody{padding:12px}.clipbody b{font-size:13px}.clipbody p{color:var(--muted);font-size:11px;margin:6px 0 11px}.clipactions{display:flex;gap:7px}.clipactions button{font-size:11px;padding:7px 9px;background:#27213f}.clipactions button.secondary{background:#252d40}.notice{color:#8e9ab0;font-size:11px;margin-top:17px;line-height:1.5}
@media(max-width:900px){.app{grid-template-columns:1fr}.side{display:none}main{padding:22px 15px}.grid{grid-template-columns:1fr}.cliplist{grid-template-columns:1fr 1fr}}
@media(max-width:520px){.cliplist{grid-template-columns:1fr}.top h1{font-size:24px}.row{flex-direction:column}}
</style>
</head>
<body>
<div class="app">
<aside class="side">
  <div class="brand"><div class="logo">▶</div> ClipAI <span style="color:#a78bfa">Studio</span></div>
  <div class="navlabel">WORKSPACE</div>
  <nav class="nav">
    <a class="active" href="#">✦ &nbsp; Criar cortes</a>
    <a href="#resultados">▣ &nbsp; Meus projetos</a>
    <a href="#config">⚙ &nbsp; Configurações</a>
  </nav>
  <div class="navlabel">PLATAFORMA</div>
  <nav class="nav"><a href="#fontes">↗ &nbsp; Fontes compatíveis</a><a href="#ajuda">? &nbsp; Central de ajuda</a></nav>
  <div class="sidefoot">ClipAI Studio · Protótipo<br>Seu conteúdo, seus melhores momentos.</div>
</aside>
<main>
  <header class="top">
    <div><div class="eyebrow">Seu estúdio de conteúdo</div><h1>Transforme vídeos em cortes.</h1><p class="sub">Adicione um vídeo, encontre os melhores momentos e prepare seus clipes.</p></div>
    <div class="avatar">CA</div>
  </header>
  <section class="grid">
    <div class="card">
      <h2>Adicionar conteúdo</h2><p class="desc">Cole um link público compatível ou envie um arquivo do seu computador.</p>
      <div class="tabs"><button class="tab active" id="linkTab" type="button">↗ Link de vídeo</button><button class="tab" id="fileTab" type="button">↑ Enviar arquivo</button></div>
      <div id="linkPane">
        <div class="row"><input class="field" id="videoUrl" placeholder="Cole aqui o link do vídeo ou da live..."><button id="loadBtn" type="button">Adicionar</button></div>
        <div class="platforms" id="fontes"><span class="pill">YouTube</span><span class="pill">Twitch</span><span class="pill">TikTok</span><span class="pill">Kick</span><span class="pill">Instagram*</span></div>
        <p class="hint">*A disponibilidade depende das permissões e das opções de acesso de cada plataforma. O protótipo não baixa conteúdo automaticamente por URL.</p>
      </div>
      <div id="filePane" style="display:none">
        <div class="drop" id="drop"><div style="font-size:30px">☁</div><strong>Arraste seu vídeo para cá</strong><small>MP4, MOV ou WebM · arquivo local</small><label class="uploadbtn" for="fileInput">Escolher arquivo</label><input id="fileInput" type="file" accept="video/*"></div>
        <p class="hint" id="fileName">Nenhum arquivo selecionado.</p>
      </div>
      <div class="status" id="status"></div>
    </div>
    <div class="card" id="config">
      <h2>Configurações dos cortes</h2><p class="desc">Escolha como deseja preparar seus clipes.</p>
      <div class="settings">
        <div class="setting"><label>Formato do vídeo</label><select id="format"><option value="9:16">Vertical · 9:16 (Reels/Shorts/TikTok)</option><option value="16:9">Horizontal · 16:9 (YouTube)</option><option value="1:1">Quadrado · 1:1</option></select></div>
        <div class="setting"><label>Duração de cada corte</label><select id="duration"><option>30 a 60 segundos</option><option>15 a 30 segundos</option><option>60 a 90 segundos</option><option>Até 3 minutos</option></select></div>
        <div class="setting"><label>Legendas</label><select id="captions"><option>Legendas em português</option><option>Sem legendas</option><option>Legendas em inglês</option></select></div>
        <div class="setting"><label>Estilo de identificação</label><select id="style"><option>Momentos mais interessantes</option><option>Engraçados e descontraídos</option><option>Informativos e dicas</option><option>Reações e emoções</option></select></div>
      </div>
      <button class="wide" id="generate" type="button">✦ Encontrar melhores momentos</button>
      <p class="hint">A análise automática por IA será conectada na próxima etapa do desenvolvimento.</p>
    </div>
  </section>
  <section class="results" id="resultados">
    <div class="resultshead"><div><h2 style="margin:0 0 5px">Prévia dos cortes</h2><p class="desc" style="margin:0">Exemplos de como seus resultados serão organizados.</p></div><span class="pill" id="count">0 cortes</span></div>
    <div class="cliplist" id="clips">
      <div class="card" style="grid-column:1/-1;text-align:center;color:#929bb0;padding:28px">Seus cortes aparecerão aqui depois de adicionar um vídeo.</div>
    </div>
  </section>
  <p class="notice" id="ajuda">Aviso: este é o primeiro protótipo visual e funcional. A geração real de cortes, transcrição por IA, processamento de vídeos longos e integração com links externos exigem um servidor e serviços/API próprios. Use apenas vídeos que você tenha autorização para editar e publicar.</p>
</main>
</div>
<script>
const $=id=>document.getElementById(id);
let selectedFile=null, sourceReady=false;
function status(msg){$('status').textContent=msg;$('status').classList.add('show')}
$('linkTab').onclick=()=>{ $('linkPane').style.display='block';$('filePane').style.display='none';$('linkTab').classList.add('active');$('fileTab').classList.remove('active')};
$('fileTab').onclick=()=>{ $('linkPane').style.display='none';$('filePane').style.display='block';$('fileTab').classList.add('active');$('linkTab').classList.remove('active')};
function acceptFile(file){if(!file)return;if(!file.type.startsWith('video/')){status('Escolha um arquivo de vídeo válido.');return}selectedFile=file;sourceReady=true;$('fileName').textContent='Arquivo selecionado: '+file.name;status('Vídeo carregado no navegador. Você já pode testar a prévia do fluxo de cortes.')}
$('fileInput').onchange=e=>acceptFile(e.target.files[0]);
$('drop').ondragover=e=>{e.preventDefault();$('drop').classList.add('drag')};
$('drop').ondragleave=()=> $('drop').classList.remove('drag');
$('drop').ondrop=e=>{e.preventDefault();$('drop').classList.remove('drag');acceptFile(e.dataTransfer.files[0])};
$('loadBtn').onclick=()=>{let u=$('videoUrl').value.trim();if(!u){status('Cole um link primeiro.');return}try{new URL(u)}catch{status('Esse link parece inválido. Confira e tente novamente.');return}sourceReady=true;status('Link registrado. A importação direta depende da integração/API da plataforma e ainda não está ativada neste protótipo.')};
$('generate').onclick=()=>{if(!sourceReady){status('Primeiro adicione um link ou envie um vídeo.');return}
const names=['Momento de destaque','Trecho para compartilhar','Melhor reação'];const icons=['✦','▶','⚡'];$('clips').innerHTML='';
names.forEach((n,i)=>{let el=document.createElement('div');el.className='clip';el.innerHTML=`<div class="thumb">${icons[i]}<span class="time">${['00:24','01:18','02:42'][i]}</span></div><div class="clipbody"><b>${n}</b><p>Prévia demonstrativa · formato ${$('format').value}</p><div class="clipactions"><button type="button" class="preview">▶ Prévia</button><button type="button" class="secondary" disabled title="Disponível após integrar o processamento">Exportar</button></div></div>`;$('clips').appendChild(el)});
$('count').textContent='3 prévias';status('Prévia criada! Estes são exemplos de resultado; a detecção real por IA ainda precisa ser integrada.');
document.querySelectorAll('.preview').forEach(b=>b.onclick=()=>alert('A prévia real será exibida quando o motor de edição de vídeo estiver conectado.'));
};
</script>
</body>
</html>
