/**
 * Google Apps Script — Upload Automático de Narrações para o Google Drive
 * Projeto: Kelvyn Leandro / @RPM_LIVRE — Estúdio de Narração
 * Pasta de destino: Aprendizado - Google Antigravity Motion Design
 *
 * COMO IMPLANTAR (60 segundos):
 * 1. Abra https://script.google.com logado em kelvyn.leandro07@gmail.com
 * 2. Clique em "Novo projeto", apague o conteúdo de Código.gs e cole este arquivo inteiro.
 * 3. Clique em "Implantar" -> "Nova implantação" -> Tipo: "App da Web".
 * 4. "Executar como": Eu | "Quem pode acessar": Qualquer pessoa.
 * 5. Autorize o acesso ao seu Google Drive, copie a URL gerada (.../exec)
 *    e cole na aba "Google Drive" do Estúdio RPM Livre.
 */

const TARGET_FOLDER_ID = '12GUI1vIl0WHWoVNlROVeTTcHz__CL8nX';

function doGet() {
  const folder = DriveApp.getFolderById(TARGET_FOLDER_ID);
  return jsonOut({
    ok: true,
    service: 'RPM Livre Audio Uploader',
    folderName: folder.getName(),
    folderId: TARGET_FOLDER_ID,
  });
}

function doPost(e) {
  try {
    const body = JSON.parse(e.postData.contents);
    const folder = DriveApp.getFolderById(TARGET_FOLDER_ID);

    if (body.action === 'ping') {
      return jsonOut({
        ok: true,
        folderName: folder.getName(),
        folderId: TARGET_FOLDER_ID,
      });
    }

    const wavName = (body.wavName || ('narracao_rpm_livre_' + Date.now() + '.wav')).replace(/[^a-zA-Z0-9._-]/g, '_');
    const wavBytes = Utilities.base64Decode(body.wavBase64);
    const wavBlob = Utilities.newBlob(wavBytes, 'audio/wav', wavName);
    const wavFile = folder.createFile(wavBlob);

    let markersFileId = null;
    let markersUrl = null;
    if (body.markers) {
      const jsonName = wavName.replace(/\.wav$/i, '') + '_markers.json';
      const jsonBlob = Utilities.newBlob(JSON.stringify(body.markers, null, 2), 'application/json', jsonName);
      const jf = folder.createFile(jsonBlob);
      markersFileId = jf.getId();
      markersUrl = jf.getUrl();
    }

    return jsonOut({
      ok: true,
      fileId: wavFile.getId(),
      fileName: wavFile.getName(),
      url: wavFile.getUrl(),
      sizeBytes: wavBytes.length,
      markersFileId: markersFileId,
      markersUrl: markersUrl,
    });
  } catch (err) {
    return jsonOut({
      ok: false,
      error: String(err),
    });
  }
}

function jsonOut(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
