// Camada de nuvem: login por e-mail e senha e sincronização com o Firestore.
// O Firestore guarda uma cópia no aparelho, então dá para usar sem internet;
// o que for marcado offline sobe sozinho quando a conexão volta.
import * as fb from './vendor/firebase.js';
import {firebaseConfig} from './firebase-config.js';

const ESPERA_REDE = 2500;   // depois disso a gravação continua em segundo plano
const ESPERA_CACHE = 3500;  // sem resposta do servidor, abre com a cópia do aparelho

const configurado = !!(firebaseConfig.apiKey && firebaseConfig.projectId);
let auth = null, banco = null;

if (configurado) {
  const app = fb.initializeApp(firebaseConfig);
  auth = fb.getAuth(app);
  banco = fb.initializeFirestore(app, {
    localCache: fb.persistentLocalCache({tabManager: fb.persistentMultipleTabManager()})
  });
}

const ERROS = {
  'auth/invalid-credential': 'E-mail ou senha não conferem.',
  'auth/wrong-password': 'E-mail ou senha não conferem.',
  'auth/user-not-found': 'E-mail ou senha não conferem.',
  'auth/invalid-email': 'Esse e-mail não parece válido.',
  'auth/user-disabled': 'Essa conta foi desativada no Firebase.',
  'auth/too-many-requests': 'Muitas tentativas. Espere alguns minutos.',
  'auth/network-request-failed': 'Sem internet. O primeiro acesso precisa de conexão.',
  'auth/operation-not-allowed': 'Ative "E-mail/senha" em Authentication, no Firebase.',
  'auth/unauthorized-domain': 'Adicione este endereço em Authentication > Settings > Authorized domains.',
  'permission-denied': 'O banco recusou o acesso. Confira o UID nas regras do Firestore.'
};
const explica = e => ERROS[e.code] || `Não deu certo (${e.code || e.message}).`;

function abrir(uid, {aoMudar, aoErro, aoEstado}) {
  const colecao = fb.collection(banco, 'usuarios', uid, 'rota');
  const ultimo = new Map();   // última versão conhecida de cada documento
  let respondeu = false, pendentes = 0, offline = true, guardado = null;

  const estado = () => offline
    ? (pendentes ? 'Sem internet. Guardado aqui, sobe depois' : 'Sem internet')
    : (pendentes ? 'Salvando…' : 'Sincronizado');

  const entrega = snap => {
    snap.docs.forEach(d => ultimo.set(d.id, d.data()));
    aoMudar(snap.docs.map(d => ({id: d.id, dados: d.data()})));
  };

  const relogio = setTimeout(() => {
    if (respondeu) return;
    // Só abre com a cópia local se ela tiver algo: vazio offline não quer dizer que não há dados.
    if (guardado && guardado.docs.length) { respondeu = true; entrega(guardado); aoEstado(estado()); }
    else aoEstado('Sem resposta. Confira a internet');
  }, ESPERA_CACHE);

  const parar = fb.onSnapshot(colecao, {includeMetadataChanges: true}, snap => {
    guardado = snap;
    offline = snap.metadata.fromCache;
    pendentes = snap.docs.filter(d => d.metadata.hasPendingWrites).length;
    if (!offline && !respondeu) { respondeu = true; clearTimeout(relogio); }
    if (respondeu) { entrega(snap); aoEstado(estado()); }
  }, e => { clearTimeout(relogio); aoErro(explica(e)); });

  // Grava só os campos que mudaram, para um aparelho não apagar o que o outro marcou.
  async function gravar(id, dados) {
    const antes = ultimo.get(id) || {}, muda = {};
    for (const k in dados) if (JSON.stringify(dados[k]) !== JSON.stringify(antes[k])) muda[k] = dados[k];
    if (!Object.keys(muda).length) return;
    const envio = fb.setDoc(fb.doc(colecao, id), muda, {merge: true});
    envio.catch(e => aoErro(explica(e)));
    await Promise.race([envio.catch(() => {}), new Promise(r => setTimeout(r, offline ? 150 : ESPERA_REDE))]);
  }
  return {gravar, estado, parar, pendente: () => pendentes > 0};
}

window.Nuvem = {
  configurado, explica, abrir,
  observar: fn => fb.onAuthStateChanged(auth, fn),
  entrar: (email, senha) => fb.signInWithEmailAndPassword(auth, email, senha),
  esqueci: email => fb.sendPasswordResetEmail(auth, email),
  // Ao sair, apaga também a cópia guardada neste aparelho.
  async sair() {
    await fb.signOut(auth);
    try { await fb.terminate(banco); await fb.clearIndexedDbPersistence(banco); } catch {}
    location.reload();
  }
};
window.dispatchEvent(new Event('nuvem'));
