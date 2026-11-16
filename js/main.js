/**
 * Script Principal do Site de Casamento de Elsa & Maik
 * Interações, QR Code do Álbum, Cópia de IBAN, Adicionar ao Calendário, Menu Mobile e FAQs
 */

document.addEventListener("DOMContentLoaded", () => {
  const config = window.WEDDING_CONFIG || {};

  initHeaderAndNav();
  initDynamicData(config);
  initCloudAlbumQR(config);
  initClipboardCopy();
  initCalendarGenerator(config);
  initFAQAccordion();
  initScrollAnimations();
});

/* ----------------------------------------------------
   1. Navegação e Menu Mobile
---------------------------------------------------- */
function initHeaderAndNav() {
  const header = document.querySelector(".site-header");

  // Efeito sticky com sombra ao fazer scroll
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      header?.classList.add("scrolled");
    } else {
      header?.classList.remove("scrolled");
    }
  });
}

/* ----------------------------------------------------
   2. Preenchimento Dinâmico com base em config.js
---------------------------------------------------- */
function initDynamicData(config) {
  if (!config.couple) return;

  // Atualiza datas e textos principais caso necessário
  const coupleNames = document.querySelectorAll(".dynamic-couple-names");
  coupleNames.forEach(el => el.textContent = `${config.couple.bride} & ${config.couple.groom}`);

  const formattedDates = document.querySelectorAll(".dynamic-wedding-date");
  formattedDates.forEach(el => el.textContent = config.date.formattedDate);

  const churchTitle = document.getElementById("church-venue-name");
  if (churchTitle) churchTitle.textContent = config.locations.ceremony.venue;

  const quintaTitle = document.getElementById("quinta-venue-name");
  if (quintaTitle) quintaTitle.textContent = config.locations.reception.venue;

  const ibanText = document.getElementById("iban-display");
  if (ibanText) ibanText.textContent = config.gifts.iban;

  const mbwayText = document.getElementById("mbway-display");
  if (mbwayText) mbwayText.textContent = config.gifts.mbway;
}

/* ----------------------------------------------------
   3. Álbum Colaborativo & QR Code
---------------------------------------------------- */
function initCloudAlbumQR(config) {
  const albumUrl = config.cloudAlbum?.url || "https://photos.google.com";
  const qrImage = document.getElementById("album-qr-image");
  const albumLinkBtn = document.getElementById("album-open-btn");
  const qrDownloadBtn = document.getElementById("album-qr-download");

  // Gera o QR Code com alta resolução (300x300) em tons elegantes verde e creme
  const qrApiUrl = `https://api.qrserver.com/v1/create-qr-code/?size=360x360&color=2e4635&bgcolor=fbfaf6&margin=1&data=${encodeURIComponent(albumUrl)}`;

  if (qrImage) {
    qrImage.src = qrApiUrl;
    qrImage.alt = `QR Code para o Álbum de Fotos de Casamento de ${config.couple?.bride} & ${config.couple?.groom}`;
  }

  if (albumLinkBtn) {
    albumLinkBtn.href = albumUrl;
  }

  // Permite aos noivos descarregar o QR Code em alta definição para imprimirem em cartões para as mesas
  if (qrDownloadBtn) {
    qrDownloadBtn.addEventListener("click", async (e) => {
      e.preventDefault();
      try {
        const res = await fetch(qrApiUrl);
        const blob = await res.blob();
        const blobUrl = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = blobUrl;
        a.download = `QRCode-Album-Casamento-${config.couple?.bride || 'Elsa'}-e-${config.couple?.groom || 'Maik'}.png`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(blobUrl);
        showToast("QR Code descarregado com sucesso!");
      } catch (err) {
        // Fallback abre imagem numa nova aba para guardar
        window.open(qrApiUrl, "_blank");
      }
    });
  }
}

/* ----------------------------------------------------
   4. Cópia Rápida para Área de Transferência (IBAN & MB WAY)
---------------------------------------------------- */
function initClipboardCopy() {
  const copyButtons = document.querySelectorAll(".btn-copy");

  copyButtons.forEach(btn => {
    btn.addEventListener("click", async () => {
      const textToCopy = btn.getAttribute("data-copy") || "";
      const label = btn.getAttribute("data-label") || "Informação";

      try {
        await navigator.clipboard.writeText(textToCopy);
        showToast(`${label} copiado para a área de transferência!`);

        // Efeito visual no botão
        const originalText = btn.innerHTML;
        btn.classList.add("copied");
        btn.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg> Copiado!`;

        setTimeout(() => {
          btn.classList.remove("copied");
          btn.innerHTML = originalText;
        }, 2500);
      } catch (err) {
        showToast(`Erro ao copiar. Pode copiar manualmente: ${textToCopy}`);
      }
    });
  });
}

/* ----------------------------------------------------
   5. Adicionar aos Calendários (.ics e Google Calendar)
---------------------------------------------------- */
function initCalendarGenerator(config) {
  const gcalBtn = document.getElementById("btn-add-gcal");
  const icsBtn = document.getElementById("btn-add-ics");

  const title = `Casamento de ${config.couple?.bride} & ${config.couple?.groom}`;
  const details = `Celebração do Casamento de ${config.couple?.bride} & ${config.couple?.groom}.\nCerimónia: ${config.locations?.ceremony?.venue} (14h00).\nCopo de Água: ${config.locations?.reception?.venue} (15h30).`;
  const location = `${config.locations?.ceremony?.venue}, ${config.locations?.ceremony?.address}`;

  // Datas no formato UTC (10 de Julho de 2027 das 14h00 às 02h00)
  const startIso = "20270710T130000Z";
  const endIso = "20270711T020000Z";

  // Google Calendar URL
  if (gcalBtn) {
    const gcalUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(title)}&dates=${startIso}/${endIso}&details=${encodeURIComponent(details)}&location=${encodeURIComponent(location)}`;
    gcalBtn.href = gcalUrl;
  }

  // Ficheiro .ics (iCalendar para iPhone, Outlook, Mac e Android)
  if (icsBtn) {
    icsBtn.addEventListener("click", (e) => {
      e.preventDefault();
      const icsContent = [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//Casamento Elsa e Maik//PT",
        "CALSCALE:GREGORIAN",
        "METHOD:PUBLISH",
        "BEGIN:VEVENT",
        `UID:${Date.now()}@elsaemaik.casamento`,
        `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, "").split(".")[0]}Z`,
        `DTSTART:${startIso}`,
        `DTEND:${endIso}`,
        `SUMMARY:${title}`,
        `DESCRIPTION:${details.replace(/\n/g, "\\n")}`,
        `LOCATION:${location}`,
        "STATUS:CONFIRMED",
        "END:VEVENT",
        "END:VCALENDAR"
      ].join("\r\n");

      const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
      const link = document.createElement("a");
      link.href = window.URL.createObjectURL(blob);
      link.setAttribute("download", `Casamento-${config.couple?.bride}-e-${config.couple?.groom}.ics`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      showToast("Ficheiro de calendário descarregado!");
    });
  }
}

/* ----------------------------------------------------
   6. Perguntas Frequentes (FAQ Acordeão)
---------------------------------------------------- */
function initFAQAccordion() {
  const faqItems = document.querySelectorAll(".faq-item");

  faqItems.forEach(item => {
    const questionBtn = item.querySelector(".faq-question");
    questionBtn?.addEventListener("click", () => {
      const isOpen = item.classList.contains("active");

      // Fecha todos os outros para manter o design limpo
      faqItems.forEach(otherItem => {
        if (otherItem !== item) {
          otherItem.classList.remove("active");
          otherItem.querySelector(".faq-question")?.setAttribute("aria-expanded", "false");
        }
      });

      item.classList.toggle("active", !isOpen);
      questionBtn.setAttribute("aria-expanded", !isOpen ? "true" : "false");
    });
  });
}

/* ----------------------------------------------------
   7. Notificação Toast
---------------------------------------------------- */
function showToast(message) {
  let toast = document.getElementById("site-toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "site-toast";
    toast.className = "toast";
    document.body.appendChild(toast);
  }

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 3500);
}

/* ----------------------------------------------------
   8. Animações Suaves de Entrada
---------------------------------------------------- */
function initScrollAnimations() {
  const animatedElements = document.querySelectorAll(".reveal");

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  animatedElements.forEach(el => observer.observe(el));
}
