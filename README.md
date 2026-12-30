# Fauna XP

Rotina em forma de RPG 8-bit. Estudo, treino, água, comida e sono viram golpes contra um bicho da fauna brasileira por semana, fazem o time evoluir e rendem insígnias até dezembro de 2027.

Funciona no celular e no computador, sincroniza entre os dois e abre sem internet.

## O que tem

- **Hoje:** metas do dia, cronômetro de foco e batalha animada que reage ao toque
- **Semana:** agenda editável e grade de aulas, com a regra de um check-in por dia na academia
- **Comida:** calorias, proteína, porções de cada prato e lista de compras, calculadas pelo peso
- **Time:** acampamento, evolução dos bichos, álbum e insígnias
- **Jornada:** datas importantes, gráficos de peso e cintura, cópia dos dados
- **Visual:** tema claro e escuro, cenário que acompanha o mouse e movimento que dá para desligar

O botão "Ver demonstração", na tela de login, abre tudo com dados inventados.

## Como funciona

| Parte | Tecnologia |
|---|---|
| Interface | HTML, CSS e JavaScript puro, sem framework nem etapa de build |
| Animação | Canvas em baixa resolução, 30 quadros por segundo, sprites desenhados em texto |
| Login | Firebase Authentication, e-mail e senha |
| Dados | Cloud Firestore, com cópia local para uso offline |
| Instalação | PWA: manifest e service worker |
| Hospedagem | GitHub Pages |

Cada dia é um documento em `usuarios/{uid}/rota/`. O site grava só os campos que mudaram, então marcar coisas diferentes no celular e no computador ao mesmo tempo não apaga nada. XP, nível e insígnias não são gravados: são calculados a partir dos dias.

## Colocar no ar

### 1. Firebase

1. Em [console.firebase.google.com](https://console.firebase.google.com), crie um projeto. Pode desligar o Google Analytics. O plano gratuito (Spark) basta.
2. **Authentication:** em *Sign-in method*, ative **E-mail/senha**. Em *Users*, adicione seu usuário com e-mail e uma senha só sua, e copie o **UID** que aparece na lista.
3. **Authentication > Settings > Authorized domains:** adicione `SEU-USUARIO.github.io`.
4. **Firestore Database:** crie o banco em modo de produção. A região `southamerica-east1` é São Paulo e não dá para trocar depois.
5. **Firestore > Rules:** cole o conteúdo de `firestore.rules`, troque `COLE_SEU_UID_AQUI` pelo seu UID e publique.
6. **Configurações do projeto > Geral > Seus apps:** registre um app da Web, sem Hosting, e copie os valores para `firebase-config.js`.

Os valores de `firebase-config.js` podem ficar públicos. Quem protege os dados são o login e as regras. O UID vai só nas regras, no console.

### 2. GitHub Pages

1. Envie estes arquivos para a raiz de um repositório público.
2. Em **Settings > Pages**, escolha *Deploy from a branch*, branch `main`, pasta `/ (root)`.
3. O site abre em `https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/` em alguns minutos.

### 3. Primeiro acesso

Entre com o e-mail e a senha criados no Firebase. O site pergunta se você tem um arquivo de dados para trazer. **Nunca envie esse arquivo ao GitHub:** ele tem informações pessoais.

## Arquivos

| Arquivo | Para quê |
|---|---|
| `app.js` | Regras do jogo, telas e animação |
| `nuvem.js` | Login e sincronização |
| `sw.js` | Uso offline e atualização automática |
| `firebase-config.js` | Endereço do seu projeto no Firebase |
| `firestore.rules` | Quem pode ler e gravar |
| `vendor/firebase.js` | SDK do Firebase 13.5.1, empacotado (licença Apache 2.0) |
| `fontes/` | VT323 e Press Start 2P (licença OFL) |

As contas de alimentação são estimativas para adulto saudável e não substituem um nutricionista.
