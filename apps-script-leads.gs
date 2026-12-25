// Planilha: Derik Testa — Leads Achadinhos (aba Leads)
// Implantar como Web App: executar como "Eu", acesso "Qualquer pessoa".
const SHEET_ID = '1Xl0AC3M5QzCPcAkUZUHjPgavUASN-HAs7vWu0D2IKRU';
function doPost(e) {
  const p = (e && e.parameter) || {};
  const nome = String(p.nome || '').slice(0, 120).trim();
  const whats = String(p.whatsapp || '').slice(0, 30).trim();
  if (!nome || whats.replace(/\D/g, '').length < 10 || p.consentimento !== 'sim') {
    return ContentService.createTextOutput(JSON.stringify({ok:false})).setMimeType(ContentService.MimeType.JSON);
  }
  SpreadsheetApp.openById(SHEET_ID).getSheetByName('Leads')
    .appendRow([new Date(), nome, whats, String(p.origem || 'site-achadinhos').slice(0,80), 'sim', '']);
  return ContentService.createTextOutput(JSON.stringify({ok:true})).setMimeType(ContentService.MimeType.JSON);
}
