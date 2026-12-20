<div align="center">

<img src="docs/imagens/jarvis-hud-previa.png" alt="JARVIS HUD — assistente pessoal rodando num celular Android aposentado" width="420">

# 🤖 Jarvis Para Celular

**Transforme um celular Android aposentado em um assistente de voz de bancada.**

Ele escuta, pensa com um modelo de IA na nuvem e responde falando em
português, com uma cara holográfica animada que vibra no ritmo da voz —
tudo rodando dentro do próprio celular, sem depender de PC ligado.

[![Licença: MIT](https://img.shields.io/badge/licença-MIT-blue.svg)](LICENSE)
[![Plataforma](https://img.shields.io/badge/Android-Termux-green.svg)](#requisitos)
[![Cérebro](https://img.shields.io/badge/cérebro-API%20NVIDIA-76b900.svg)](#como-funciona)
[![Voz](https://img.shields.io/badge/voz-edge--tts-orange.svg)](#recursos)

</div>

---

## O que é

Projeto pessoal e autoral de **[@Ganho-Real](https://github.com/Ganho-Real)**,
nascido num Poco X3 GT que estava parado na gaveta. Em vez de virar lixo
eletrônico, o celular aposentado virou um "Jarvis" de bancada: fica na
tomada, com a cara acesa na tela, pronto para conversar por voz.

Não é cópia de nenhum projeto pronto: a casca visual, o servidor local e as
integrações foram escritos do zero para rodar dentro do celular, usando o
[Termux](https://f-droid.org/packages/com.termux/) como base. O cérebro é um
modelo de IA acessado por API e a voz é sintetizada frase a frase, então a
conversa flui sem aquela espera de "gerar tudo para depois falar".

> 💡 **A ideia em uma frase:** celular velho + Termux + uma chave gratuita de
> IA = assistente de voz dedicado, com cara de filme e custo quase zero.

## Recursos

### 🗣️ Conversa por voz em português

- Escuta pelo reconhecimento de voz do Chrome (Web Speech), com modo de
  **escuta contínua** liga/desliga nas configurações.
- Respostas em **streaming frase a frase**: a primeira frase já é falada
  enquanto o resto ainda está sendo gerado, e o áudio da frase seguinte é
  pré-buscado em fila — nada de resposta "no soquinho", sem fluidez.
- Persona de mordomo calmo que chama você de "senhor", com respostas
  naturais e completas, pensadas para serem ouvidas, não lidas.

### 🧠 Cérebro via API, com reserva automática

- Integração com a **API da NVIDIA** (endpoint compatível com OpenAI).
- **Modelo principal rápido** para voz e **modelo reserva** que entra
  sozinho se o principal cair ou sair do ar.
- Lista de modelos conferida contra o catálogo vivo do provedor e trocável
  nas configurações, sem editar código.

### 🎭 Quatro caras animadas

Todas reagem à **amplitude real da voz** enquanto ele fala:

| Cara | Estilo |
|---|---|
| **Rede neural dourada** | Esfera de partículas e filamentos pulsando, clima de filme de super-herói |
| **Reator arc azul** | Anéis segmentados girando em torno de um núcleo brilhante |
| **Ultron vermelho** | Olhos vermelhos e boca que vibra — o nome na tela muda junto |
| **JARVIS HUD** | Esfera central com painéis de Sistemas/Mensagens/Tarefas/Voz, feixe vertical, chão em perspectiva com reflexo e **6 cores de tema** (azul, dourado, vermelho, verde, roxo e ciano) |

![Três das caras do Jarvis: rede neural dourada, reator arc azul e Ultron vermelho](docs/imagens/jarvis-caras.png)

### 🎙️ Vozes e personagens

- Voz padrão masculina grave em português, com **tom e velocidade
  ajustáveis** e botão para ouvir antes de aplicar.
- Várias vozes trocáveis nas configurações.
- **Personagens** (presets de voz + persona): JARVIS padrão, Pica-Pau
  inspirado e Narrador de rodeio inspirado — sempre *inspirados*, sem
  clonagem de voz de nenhuma pessoa ou personagem.

### 📱 Feito para morar no celular

- **PWA instalável**: ícone próprio na tela inicial, tela cheia, sem barra
  do navegador. Se o servidor local estiver acordando, mostra uma tela de
  "Acordando, senhor…" e tenta de novo sozinho.
- **Sobe sozinho no boot** com o Termux:Boot, com wake-lock para o Android
  não matar o processo.
- **Vigia**: um supervisor confere o servidor periodicamente e relança
  sozinho se ele cair, com registro em log — provado derrubando o servidor
  de propósito e vendo ele voltar em menos de um minuto.
- **Configurações no próprio aparelho**, protegidas por PIN: modelo,
  chave, cara, cor, voz, personagem, escuta contínua, status do cérebro e
  reinício do serviço.

<div align="center">
<img src="docs/imagens/jarvis-poco-previa.png" alt="Rede neural dourada do Jarvis em espera" width="380">
<br>
<em>A rede neural dourada em espera: "Sistemas em espera", pronto para o toque.</em>
</div>

## Como funciona

```
┌──────────────────────── celular Android ────────────────────────┐
│                                                                 │
│   Chrome (PWA) ──────► jarvis-server.py (Termux, Python)        │
│   • cara animada       ├─ /api/chat-stream ──► API NVIDIA       │
│   • escuta (Web        ├─ /api/tts ──────────► edge-tts         │
│     Speech)            ├─ /api/settings (PIN, config local)     │
│   • fila de áudio      └─ página de setup da chave (uso único)  │
│     frase a frase                                               │
└─────────────────────────────────────────────────────────────────┘
              ▲                                    │
              └── Termux:Boot + vigia ─────────────┘
                  (sobe no boot e relança se cair)
```

1. Você toca na tela para despertar e fala; o Chrome transcreve sua voz.
2. O servidor local manda o texto para o modelo de IA e recebe a resposta
   em streaming.
3. Cada frase completa vira áudio na hora e entra na fila de reprodução,
   enquanto as próximas frases já estão sendo geradas e sintetizadas.
4. A cara anima com a amplitude real do áudio que está saindo.

### Estrutura do repositório

```
jarvis-para-celular/
├── app/
│   ├── index.html            # casca única: caras, escuta, fila de áudio
│   ├── jarvis-server.py      # servidor local (Python, biblioteca padrão)
│   ├── manifest.webmanifest  # PWA instalável
│   ├── sw.js                 # service worker (rede primeiro)
│   └── icons/                # ícones do app
├── scripts/
│   └── boot-jarvis.sh        # subida automática com Termux:Boot
├── docs/imagens/             # prévias usadas neste README
├── config.example.json       # exemplo de configuração, sem valores reais
├── requirements.txt          # edge-tts
└── LICENSE                   # MIT
```

- `app/index.html` — HTML/CSS/JS sem framework: caras em canvas/CSS,
  escuta pelo Web Speech, configurações com PIN.
- `app/jarvis-server.py` — Python puro: serve a casca em
  `127.0.0.1:8765`, faz proxy para a NVIDIA com streaming frase a frase,
  gera a voz com `edge-tts` e guarda as configurações no aparelho.

## Requisitos

- 📱 Um celular Android aposentado (testado num **Poco X3 GT**, Android 13 /
  MIUI 14) — de preferência dedicado, sem conta pessoal logada, e morando
  na tomada.
- [Termux](https://f-droid.org/packages/com.termux/) e
  [Termux:Boot](https://f-droid.org/packages/com.termux.boot/) — instale os
  dois da **mesma fonte** (F-Droid), senão as assinaturas não combinam e a
  instalação falha.
- Chrome no celular (a escuta usa o Web Speech dele).
- Uma chave gratuita da [NVIDIA Build](https://build.nvidia.com/) (começa
  com `nvapi-`) — cada usuário usa a **sua própria** chave.
- Wi-Fi em casa: o cérebro e a voz são serviços online.

## Instalação

### 1. Prepare o celular

1. Faça reset de fábrica e **não** logue sua conta pessoal principal — se
   precisar de conta Google, use uma secundária dedicada ao aparelho.
2. Instale **Termux** e **Termux:Boot** pelo F-Droid (mesma fonte!).
3. Abra o Termux:Boot uma vez, para ele registrar a subida no boot.
4. Nas configurações do Android, libere **início automático** e **bateria
   sem restrições** para Termux e Termux:Boot — sem isso, a fabricante pode
   matar o processo em segundo plano e o Jarvis fica mudo.

### 2. Instale o Jarvis

No Termux do celular:

```bash
pkg update && pkg install python git
git clone https://github.com/Ganho-Real/jarvis-para-celular.git
cd jarvis-para-celular
pip install -r requirements.txt
python3 app/jarvis-server.py
```

### 3. Configure a sua chave (primeira vez)

Como ainda não há chave salva, o servidor mostra um **código de 6 dígitos
na tela do Jarvis** e abre uma página de configuração temporária na porta
`8766`. De qualquer aparelho da mesma rede:

1. Abra `http://IP-DO-CELULAR:8766` no navegador.
2. Digite o código exibido na tela do Jarvis.
3. Cole a **sua** chave da NVIDIA e confirme.

A chave é validada, salva em arquivo fechado no celular
(`~/.jarvis-nvidia-key`, permissão `600`, fora da pasta servida) e a página
de configuração **se desliga sozinha**. A chave nunca passa por chat, nunca
é exibida de volta e nunca fica no repositório.

### 4. Abra e instale como app

No Chrome do celular, abra `http://127.0.0.1:8765`, toque na tela para
despertar e permita o microfone. Para virar app de verdade: menu do Chrome
→ **Instalar app** (ou "Adicionar à tela inicial"). Na primeira abertura
das configurações (engrenagem no canto), crie um **PIN de 4 a 8 números**.

### 5. Suba sozinho ao ligar

```bash
mkdir -p ~/.termux/boot
cp scripts/boot-jarvis.sh ~/.termux/boot/
chmod +x ~/.termux/boot/boot-jarvis.sh
```

Reinicie o celular para provar: desbloqueie uma vez se ele pedir, espere um
minutinho e abra o Jarvis pelo ícone — ele tem que responder sem abrir o
Termux nem digitar nada.

## Configurações

Engrenagem no canto da tela → PIN → tudo no próprio aparelho:

- Status do cérebro, modelo principal e reserva (trocáveis)
- Substituir a chave da API (a atual nunca é mostrada)
- Cara, cor do HUD, voz com botão de teste, tom e velocidade
- Personagem (JARVIS, Pica-Pau inspirado, Narrador de rodeio inspirado)
- Escuta contínua liga/desliga
- Reiniciar o serviço

Tudo é salvo localmente no celular e restaurado ao reiniciar. O arquivo
[`config.example.json`](config.example.json) mostra o formato — **sem
valores reais**; a configuração de verdade é criada pelo próprio Jarvis
fora do repositório.

## Segurança e privacidade

- 🔑 A chave da API fica em arquivo fechado (`600`) fora da pasta servida,
  nunca é logada, nunca é exibida e nunca entra no Git (o `.gitignore`
  cobre chave, configuração local, `.env`, backups e logs).
- 🔢 As configurações são protegidas por PIN criado por você.
- 🛠️ A página de setup da chave só existe enquanto não há chave salva, com
  código de uso único, validade e limite de tentativas. Mesmo assim,
  configure em rede de confiança.
- 📴 O servidor escuta em `127.0.0.1` — a conversa acontece no aparelho; só
  o texto vai para a API do modelo e o áudio vem do serviço de voz.
- 📱 Pensado para aparelho dedicado, sem conta pessoal: se o celular for
  comprometido, não há nada seu para vazar além da chave do modelo, que
  você pode revogar no provedor.

## Limitações honestas

- **Precisa de internet**: cérebro e voz são serviços online. Sem Wi-Fi, o
  Jarvis não pensa nem fala.
- **Escuta depende do Chrome**: o reconhecimento de voz é o Web Speech do
  navegador; não há palavra de ativação dedicada ("ei, Jarvis") — o
  despertar é por toque, com escuta contínua opcional depois disso.
- **Fabricante pode matar o Termux**: MIUI e outras camadas são agressivas
  com segundo plano. Wake-lock, boot automático, vigia e liberações de
  bateria reduzem muito o problema, mas não fazem milagre em todo aparelho.
- **Aparelho antigo, patch antigo**: celular aposentado costuma estar sem
  atualização de segurança. Mantenha-o só no Wi-Fi de casa, sem conta
  pessoal, como um eletrodoméstico inteligente — não como celular principal.
- **Modelos saem do ar**: provedores aposentam modelos; por isso há modelo
  reserva automático e lista trocável nas configurações.
- Projeto pessoal, feito para um aparelho específico e depois aberto para
  quem quiser montar o seu. Use por sua conta e risco.

## Avisos

- **JARVIS, Ultron e Homem de Ferro são marcas dos seus respectivos donos.**
  Este projeto é uma homenagem de fã, sem afiliação nem endosso.
- Os personagens Pica-Pau e Narrador de rodeio são **inspirados** em estilos
  genéricos: não há clonagem de voz de nenhuma pessoa ou personagem, e
  nenhum áudio protegido é reproduzido.
- A voz usa o serviço `edge-tts` e o cérebro usa a API da NVIDIA; ambos
  dependem de internet e dos termos de cada serviço.

## Licença

[MIT](LICENSE) — Ganho-Real.

---

<div align="center">

<img src="docs/imagens/jarvis-icone.png" alt="Ícone do Jarvis Para Celular" width="96">

**Jarvis Para Celular** — porque celular aposentado também merece uma segunda vida. 🤖

</div>
