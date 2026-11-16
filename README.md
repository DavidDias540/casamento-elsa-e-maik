# 💍 Site de Casamento — Elsa & Maik

Site de casamento elegante, moderno, responsivo (mobile-first) e 100% personalizável para a **Elsa & Maik**.

Desenvolvido para ser hospedado **completamente de graça** em qualquer plataforma moderna (Vercel, Netlify, Cloudflare Pages ou GitHub Pages), sem custos de alojamento e sem anúncios de terceiros.

---

## 🌟 Funcionalidades Incluídas

- ⏳ **Contador Regressivo em Tempo Real**: Contagem decrescente para 10 de Julho de 2027.
- 📍 **Locais & Navegação GPS**:
  - **Igreja Matriz de Ribeira de Pena** (14h00) com botões diretos para Google Maps, Waze e Apple Maps.
  - **Quinta da Tojeira** (15h30) com botões diretos de GPS.
- 📅 **Adicionar aos Calendários**: Suporte a Google Calendar e download de ficheiro `.ics` (iPhone / Outlook).
- 📸 **Álbum Colaborativo na Nuvem (com QR Code)**:
  - QR Code dinâmico no ecrã.
  - Botão para descarregar o QR Code em alta resolução (para imprimir e colocar nas mesas da quinta).
  - Permite aos convidados carregar fotos e vídeos diretamente para a nuvem.
- 💌 **Confirmação de Presença (RSVP) por Email**:
  - Formulário com nome, presenças, acompanhantes, restrições alimentares (celíaco, vegetariano, alergias) e sugestão de música para o DJ.
  - Notificação direta por e-mail para os noivos e fallback para WhatsApp.
- 🎁 **Presentes & Lua de Mel**:
  - Caixas discretas para IBAN e MB WAY com botão de **"Copiar com 1 clique"**.
- ❓ **Perguntas Frequentes (FAQ)**: Acordeão interativo com esclarecimentos sobre estacionamento, crianças e fotos.

---

## 🚀 Como Hospedar de Graça (Free Hosting)

Pode escolher qualquer uma destas opções gratuitas:

### Opção 1: Vercel (A mais rápida e recomendada)
1. Crie uma conta gratuita em [vercel.com](https://vercel.com).
2. Pode instalar a CLI do Vercel (`npm i -g vercel`) e correr o comando `vercel` dentro desta pasta `Casamento`, **OU**
3. Subir esta pasta para o seu GitHub e ligar ao Vercel em 2 cliques.
4. O seu site ficará imediatamente online com um link seguro e gratuito (ex: `https://elsa-e-maik.vercel.app`).

### Opção 2: Netlify (Sem precisar de código - Arrastar e Largar)
1. Aceda a [netlify.com](https://www.netlify.com) e crie uma conta gratuita.
2. No painel, vá a **"Sites"** e arraste a pasta inteira `Casamento` para a caixa **"Drag and drop your site folder here"**.
3. Em 5 segundos o site está online e pode mudar o nome para `https://elsa-e-maik.netlify.app`.

---

## ☁️ Como Configurar o Álbum na Nuvem para Milhares de Fotos Grátis

Para garantir que têm espaço para milhares de fotos em qualidade máxima sem pagar nada:

1. **Recomendação de Ouro**: Criem uma conta Google gratuita exclusiva para o casamento (ex: `casamento.elsa.maik@gmail.com`).
   - Cada conta Google oferece **15 GB de espaço gratuito**, o que dá para entre **3.000 a 5.000 fotos de smartphone**!
2. Acedam ao [Google Fotos](https://photos.google.com) nessa conta e cliquem em **Criar Álbum**.
3. Deem o nome ao álbum (ex: *"Casamento Elsa & Maik - Fotos dos Convidados"*).
4. Cliquem nos três pontos (Opções de Partilha) e ativem:
   - ✅ **Colaboração**: *"Permitir que outras pessoas adicionem fotos"*.
5. Copiem o **Link de Partilha** gerado pelo Google Fotos.
6. Abram o ficheiro `js/config.js` deste projeto e substituam o link em `cloudAlbum.url`:
   ```javascript
   cloudAlbum: {
     url: "COLE_AQUI_O_LINK_DO_GOOGLE_FOTOS",
   }
   ```
7. Pronto! O site gerará automaticamente o novo **QR Code** para esse álbum e todos os convidados que lerem o código ou clicarem no botão enviarão as fotos diretamente para essa pasta na nuvem.

---

## 💌 Como Ativar o Envio de E-mails do RSVP (Web3Forms Gratuito)

O formulário de confirmação de presença (RSVP) já funciona por padrão abrindo o cliente de email ou WhatsApp, mas para os noivos receberem os emails automaticamente na caixa de entrada sem qualquer intervenção:

1. Acedam a [web3forms.com](https://web3forms.com) (100% gratuito).
2. Escrevam o e-mail onde a Elsa e o Maik querem receber as confirmações e cliquem em **Create Access Key**.
3. Receberão uma chave gratuita por email (uma sequência de letras e números).
4. No ficheiro `js/config.js`, colem a vossa chave em:
   ```javascript
   web3FormsAccessKey: "A_SUA_CHAVE_AQUI"
   ```
5. A partir desse momento, cada vez que um convidado carregar em "Enviar Confirmação", os noivos recebem um email formatado instantaneamente!

---

## ✏️ Personalização de Textos e Dados

Toda a informação do site está centralizada no ficheiro `js/config.js`:
- Nomes dos noivos e mensagem de boas-vindas
- Data e hora do casamento
- Moradas e horários da Igreja e da Quinta da Tojeira
- IBAN e número de MB WAY
- Perguntas frequentes e contactos

Para trocar as fotos, basta substituir os ficheiros na pasta `assets/images/`:
- `hero.jpg`: Foto principal do casal no topo
- `story.jpg`: Foto da história do casal
- `church.jpg`: Foto da Igreja de Ribeira de Pena
- `quinta.jpg`: Foto da Quinta da Tojeira
