// Rastreamento de conversões para tráfego pago.
//
// Cada conversão é enviada para os dois destinos carregados em index.html e
// projeto.html:
//   - Google Tag Manager (dataLayer): eventos personalizados `generate_lead` e
//     `whatsapp_click`, para usar como acionadores no GTM (Google Ads, GA4…).
//   - Pixel da Meta (fbq): eventos padrão `Lead` e `Contact`.
//
// Se algum dos scripts for bloqueado (ad blocker, por exemplo), o evento é
// apenas ignorado — nunca quebra o fluxo do usuário.

const sendConversion = (gtmEvent, metaEvent, label) => {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: gtmEvent, event_label: label });

  if (typeof window.fbq === "function") {
    window.fbq("track", metaEvent, { content_name: label });
  }
};

// Formulário enviado e gravado com sucesso.
export const trackLead = (formName) => sendConversion("generate_lead", "Lead", formName);

// Clique em um botão/link de WhatsApp; `location` identifica qual botão.
export const trackWhatsAppClick = (location) =>
  sendConversion("whatsapp_click", "Contact", location);
