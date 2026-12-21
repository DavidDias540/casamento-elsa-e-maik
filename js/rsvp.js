/**
 * Gestão do Formulário de Confirmação de Presença (RSVP)
 * Integração com envio gratuito de e-mail (Web3Forms) + fallback seguro para WhatsApp e Mailto
 */

function initRSVP() {
  const form = document.getElementById("rsvp-form");
  const responseModal = document.getElementById("rsvp-modal");
  const responseMessage = document.getElementById("rsvp-modal-text");
  const closeModalBtn = document.getElementById("rsvp-modal-close");
  const attendanceRadios = document.querySelectorAll('input[name="attendance"]');
  const attendingDetails = document.getElementById("attending-details");

  if (!form) return;

  const companionsSelect = document.getElementById("companions");
  const companionContainer = document.getElementById("companion-inputs-container");

  // Renderiza dinamicamente uma label e input para cada acompanhante selecionado
  function renderCompanionInputs(count) {
    if (!companionContainer) return;

    if (count <= 0) {
      companionContainer.style.display = "none";
      companionContainer.innerHTML = "";
      return;
    }

    // Preserva valores já digitados caso o utilizador altere o número
    const existingValues = [];
    companionContainer.querySelectorAll("input").forEach((inp, idx) => {
      existingValues[idx] = inp.value;
    });

    companionContainer.innerHTML = "";
    companionContainer.style.display = "grid";
    if (count > 1) {
      companionContainer.classList.add("multi");
    } else {
      companionContainer.classList.remove("multi");
    }

    for (let i = 1; i <= count; i++) {
      const fieldDiv = document.createElement("div");
      fieldDiv.className = "form-group companion-field";
      fieldDiv.style.marginBottom = "0";

      const previousVal = existingValues[i - 1] || "";
      const labelText = `Nome do ${i}º Acompanhante *`;
      const placeholderText = i === 1 
        ? "ex: Nome do cônjuge, namorado(a) ou amigo(a)" 
        : `ex: Nome do ${i}º acompanhante (e idade se for criança)`;

      fieldDiv.innerHTML = `
        <label class="form-label" for="companion_name_${i}">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
          ${labelText}
        </label>
        <input type="text" id="companion_name_${i}" name="companion_name_${i}" class="form-control" placeholder="${placeholderText}" value="${previousVal.replace(/"/g, '&quot;')}" required>
      `;

      companionContainer.appendChild(fieldDiv);
    }
  }

  if (companionsSelect) {
    companionsSelect.addEventListener("change", (e) => {
      renderCompanionInputs(parseInt(e.target.value, 10) || 0);
    });
  }

  function setCompanionInputsRequired(isRequired) {
    if (!companionContainer) return;
    companionContainer.querySelectorAll("input").forEach((inp) => {
      inp.required = isRequired;
    });
  }

  // Mostra ou esconde campos adicionais (acompanhantes, menu) se o convidado confirmar ou recusar
  attendanceRadios.forEach(radio => {
    radio.addEventListener("change", (e) => {
      if (e.target.value === "nao") {
        if (attendingDetails) attendingDetails.style.display = "none";
        setCompanionInputsRequired(false);
      } else {
        if (attendingDetails) attendingDetails.style.display = "block";
        setCompanionInputsRequired(true);
      }
    });
  });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const selectedAttendance = form.querySelector('input[name="attendance"]:checked')?.value || "sim";
    setCompanionInputsRequired(selectedAttendance === "sim");

    // Validação dos campos obrigatórios antes do envio
    if (!form.reportValidity()) {
      return;
    }

    const formData = new FormData(form);
    const guestName = (formData.get("guest_name") || "").trim();
    const attendance = formData.get("attendance") || "sim";
    const guestEmail = (formData.get("guest_email") || "").trim();
    const guestPhone = (formData.get("guest_phone") || "").trim();
    const companions = formData.get("companions") || "0";

    if (!guestName) {
      const nameInput = document.getElementById("guest_name");
      nameInput?.setCustomValidity("Por favor, indica o teu nome completo.");
      nameInput?.reportValidity();
      nameInput?.setCustomValidity("");
      return;
    }

    if (!guestEmail) {
      const emailInput = document.getElementById("guest_email");
      emailInput?.setCustomValidity("Por favor, indica um endereço de e-mail válido.");
      emailInput?.reportValidity();
      emailInput?.setCustomValidity("");
      return;
    }

    const submitBtn = form.querySelector('button[type="submit"]');
    const originalBtnText = submitBtn ? submitBtn.innerHTML : "Enviar";
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.innerHTML = `<span>A enviar confirmação...</span>`;
    }

    // Recolhe a lista dinâmica de acompanhantes
    const companionList = [];
    const companionInputs = companionContainer ? companionContainer.querySelectorAll("input") : [];
    companionInputs.forEach((inp, idx) => {
      const val = inp.value.trim();
      if (val) {
        companionList.push(`• ${idx + 1}º Acompanhante: ${val}`);
      }
    });

    const companionCountNum = parseInt(companions, 10) || 0;
    const totalPessoas = attendance === 'sim' ? (1 + companionCountNum) : 0;

    // Lista completa de todos os nomes para o e-mail
    let allAttendeesFormatted = `• Convidado Principal: ${guestName}`;
    if (companionList.length > 0) {
      allAttendeesFormatted += "\n" + companionList.join("\n");
    }

    const dietaryNotes = (formData.get("dietary_notes") || "").trim() || "Nenhuma restrição alimentar indicada";
    const songRequest = (formData.get("song_request") || "").trim() || "Não sugerida";
    const message = (formData.get("message") || "").trim() || "Sem mensagem adicional";

    const config = window.WEDDING_CONFIG || {};
    const accessKey = config.rsvp?.web3FormsAccessKey;
    const recipientEmail = config.rsvp?.emailRecipient || "casamento.elsa.maik@gmail.com";

    // Assunto claro para o email
    const emailSubject = attendance === 'sim'
      ? `RSVP: ${guestName} (${totalPessoas} ${totalPessoas === 1 ? 'pessoa' : 'pessoas'} - Confirmado)`
      : `RSVP: ${guestName} (Não pode comparecer)`;

    // Formata o resumo detalhado para o corpo do email
    const emailBody = `
CONFIRMAÇÃO DE PRESENÇA - CASAMENTO ELSA & MAIK
================================================
CONVIDADO PRINCIPAL: ${guestName}
ESTADO: ${attendance === 'sim' ? 'SIM, ESTARÁ PRESENTE!' : 'INFELIZMENTE NÃO PODERÁ COMPARECER'}
TOTAL DE PESSOAS CONFIRMADAS: ${attendance === 'sim' ? totalPessoas : 0}

LISTA DE TODOS OS NOMES DO GRUPO:
${attendance === 'sim' ? allAttendeesFormatted : '• ' + guestName + ' (Não comparece)'}

CONTACTOS:
• Email: ${guestEmail}
• Telemóvel: ${guestPhone || 'Não indicado'}

RESTRIÇÕES ALIMENTARES / ALERGIAS:
${dietaryNotes}

MÚSICA SUGERIDA PARA A FESTA:
${songRequest}

MENSAGEM PARA OS NOIVOS:
${message}
================================================
Enviado através do site oficial do casamento
    `.trim();

    let sentSuccessfully = false;

    // 1. Envio principal via Web3Forms (chave oficial configurada)
    if (accessKey && accessKey !== "YOUR_ACCESS_KEY_HERE") {
      try {
        const payload = {
          access_key: accessKey,
          subject: emailSubject,
          from_name: `${guestName} (RSVP Casamento)`,
          to_email: recipientEmail,
          convidado_principal: guestName,
          presenca: attendance === 'sim' ? 'SIM, ESTARÁ PRESENTE!' : 'INFELIZMENTE NÃO COMPARECE',
          total_pessoas: attendance === 'sim' ? totalPessoas : 0,
          lista_todos_os_nomes: allAttendeesFormatted,
          email_contacto: guestEmail,
          telefone_contacto: guestPhone || 'Não indicado',
          restricoes_alimentares: dietaryNotes,
          musica_sugerida: songRequest,
          mensagem: message,
        };

        const res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Accept": "application/json"
          },
          body: JSON.stringify(payload)
        });

        const json = await res.json();
        if (json.success === true || json.success === "true") {
          sentSuccessfully = true;
        } else {
          console.warn("Web3Forms retorno:", json);
        }
      } catch (err) {
        console.warn("Web3Forms indisponível, tentando envio alternativo:", err);
      }
    }

    // 2. Fallback de envio direto (caso o Web3Forms encontre bloqueio de adblocker ou rede)
    if (!sentSuccessfully) {
      try {
        const fsPayload = {
          _subject: emailSubject,
          _template: "table",
          _captcha: "false",
          "Convidado Principal": guestName,
          "Presença": attendance === 'sim' ? 'SIM, ESTARÁ PRESENTE!' : 'INFELIZMENTE NÃO COMPARECE',
          "Total de Pessoas": attendance === 'sim' ? totalPessoas : 0,
          "Lista de Todos os Nomes": allAttendeesFormatted,
          "Email do Convidado": guestEmail,
          "Telemóvel": guestPhone || 'Não indicado',
          "Restrições Alimentares": dietaryNotes,
          "Música Sugerida": songRequest,
          "Mensagem": message,
        };

        const fsRes = await fetch(`https://formsubmit.co/ajax/${recipientEmail}`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Accept": "application/json"
          },
          body: JSON.stringify(fsPayload)
        });

        const fsJson = await fsRes.json();
        if (fsJson.success === true || fsJson.success === "true") {
          sentSuccessfully = true;
        }
      } catch (fsErr) {
        console.warn("Erro no fallback de envio:", fsErr);
      }
    }

    // Se não tiver chave ou se a API falhar, disponibiliza modal com confirmação direta e opções
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalBtnText;
    }

    showRSVPResult({
      success: sentSuccessfully,
      guestName,
      attendance,
      emailBody,
      recipientEmail,
      config
    });

    if (sentSuccessfully) {
      form.reset();
      renderCompanionInputs(0);
      if (attendingDetails) attendingDetails.style.display = "block";
    }
  });

  if (closeModalBtn && responseModal) {
    closeModalBtn.addEventListener("click", () => {
      responseModal.classList.remove("active");
    });
  }
}

function showRSVPResult({ success, guestName, attendance, emailBody, recipientEmail, config }) {
  const modal = document.getElementById("rsvp-modal");
  const modalTitle = document.getElementById("rsvp-modal-title");
  const modalText = document.getElementById("rsvp-modal-text");
  const modalActions = document.getElementById("rsvp-modal-actions");

  if (!modal || !modalTitle || !modalText) return;

  if (success) {
    modalTitle.innerHTML = "💌 Confirmação Enviada com Sucesso!";
    modalText.innerHTML = `
      <p>Muito obrigado, <strong>${guestName}</strong>!</p>
      <p>${attendance === 'sim' 
        ? "A tua confirmação já foi registada e enviada diretamente para a Elsa e o Maik. Estamos ansiosos por celebrar este grande dia contigo!" 
        : "Agradecemos o teu carinho e resposta. Teremos muita pena de não contar contigo, mas estarás nos nossos corações!"}</p>
    `;
    if (modalActions) modalActions.innerHTML = "";
  } else {
    // Modo de envio local / fallback antes da configuração da chave gratuita
    const whatsappMsg = encodeURIComponent(
      `Olá Elsa e Maik! Aqui é o/a ${guestName}. ${attendance === 'sim' ? 'Confirmo com muita alegria a minha presença no vosso casamento!' : 'Infelizmente não poderei estar presente.'}`
    );
    const contacts = Array.isArray(config.rsvp?.contacts) && config.rsvp.contacts.length > 0
      ? config.rsvp.contacts
      : [{ name: "WhatsApp", phoneRaw: config.rsvp?.whatsappNumber || "+351939774595" }];
    const mailtoUrl = `mailto:${recipientEmail}?subject=${encodeURIComponent('RSVP Casamento: ' + guestName)}&body=${encodeURIComponent(emailBody)}`;
    const whatsappIcon = `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.771-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.007c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.087-.179.181-.077.355.101.173.451.745.968 1.205.667.593 1.229.778 1.402.865.173.087.275.072.376-.044.101-.116.433-.506.549-.679.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.044.073.044.419-.1.824z"/></svg>`;
    const whatsappButtonsHtml = contacts.map((contact) => {
      const cleanPhone = (contact.phoneRaw || "").replace(/[^0-9]/g, "");
      const whatsappUrl = `https://wa.me/${cleanPhone}?text=${whatsappMsg}`;
      const label = contact.name === "WhatsApp" ? "Confirmar por WhatsApp" : `WhatsApp ${contact.name}`;
      return `
          <a href="${whatsappUrl}" class="btn btn-secondary" target="_blank" rel="noopener">
            ${whatsappIcon}
            ${label}
          </a>`;
    }).join("");

    modalTitle.innerHTML = "✨ Confirmação Pronta a Enviar!";
    modalText.innerHTML = `
      <p>Obrigado, <strong>${guestName}</strong>! Para garantir que a tua resposta chega aos noivos num piscar de olhos, escolhe uma das opções:</p>
    `;
    if (modalActions) {
      modalActions.innerHTML = `
        <div class="rsvp-fallback-buttons">
          <a href="${mailtoUrl}" class="btn btn-primary" target="_blank" rel="noopener">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
            Enviar por E-mail
          </a>
          ${whatsappButtonsHtml}
        </div>
      `;
    }
  }

  modal.classList.add("active");
}

document.addEventListener("DOMContentLoaded", initRSVP);
