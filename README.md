# Estúdio de Narração — Kelvyn Leandro / @RPM_LIVRE

Estúdio web de teleprompter, captação de microfone USB/headset em **WAV 16-bit 44.1 kHz** sem compressão e envio automatizado direto para o Google Drive, seguindo a identidade visual de [kelvynleandro.com.br](https://kelvynleandro.com.br).

## Recursos
- **Seletor de Microfone USB / Headset Gamer** com modo **Áudio Cru Estúdio** (`echoCancellation: false`, `noiseSuppression: false`, `autoGainControl: false`).
- **Disco de freio ventilado reativo ao volume** em tempo real + medidor VU em `dB` com alerta de clipping.
- **5 segundos automáticos de Silêncio Anti-Ruído (Room Tone)** antes do Bloco 01 para limpeza espectral de fundo.
- **Teleprompter bloco a bloco** com atalhos de teclado (`Espaço` = próximo bloco, `R` = refazer bloco) gerando automaticamente um arquivo `_markers.json` com o timestamp exato de cada trecho.
- **Backup local em IndexedDB** + **Envio automático para o Google Drive** via [google_apps_script_drive.gs](./google_apps_script_drive.gs).
