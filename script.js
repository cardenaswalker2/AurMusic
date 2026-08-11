// Variables de Configuración de la App
// ==========================================

// Reemplaza esta URL por el enlace de Google Drive de la APK
const DOWNLOAD_URL = "https://drive.google.com/file/d/1RSKs4gOt_tIK2vwbufCKwcGsNWuH5js0/view?usp=drive_link";

const APP_VERSION = "1.0 Beta";
const PLATFORM = "Android";
const FILE_TYPE = "APK";
const STATUS = "Pruebas";

// ==========================================

document.addEventListener("DOMContentLoaded", () => {
    // Inyectar metadatos en los elementos de texto
    const badgeVersion = document.getElementById("badge-version");
    const badgePlatform = document.getElementById("badge-platform");
    const badgeType = document.getElementById("badge-type");

    const infoVersion = document.getElementById("info-version");
    const infoPlatform = document.getElementById("info-platform");
    const infoFiletype = document.getElementById("info-filetype");
    const infoStatus = document.getElementById("info-status");

    const downloadBtn = document.getElementById("download-btn");
    
    // Elementos del acordeón expandible
    const toggleBtn = document.getElementById("toggle-details-btn");
    const detailsPane = document.getElementById("details-pane");

    if (badgeVersion) badgeVersion.textContent = APP_VERSION;
    if (badgePlatform) badgePlatform.textContent = PLATFORM;
    if (badgeType) badgeType.textContent = FILE_TYPE;

    if (infoVersion) infoVersion.textContent = APP_VERSION;
    if (infoPlatform) infoPlatform.textContent = PLATFORM;
    if (infoFiletype) infoFiletype.textContent = FILE_TYPE;
    if (infoStatus) infoStatus.textContent = STATUS;

    // Lógica del botón de descarga
    if (downloadBtn) {
        downloadBtn.addEventListener("click", () => {
            window.open(DOWNLOAD_URL, "_blank");
        });
    }

    // Lógica del botón expandible (Acordeón)
    if (toggleBtn && detailsPane) {
        toggleBtn.addEventListener("click", () => {
            const isActive = toggleBtn.classList.contains("active");
            
            if (isActive) {
                toggleBtn.classList.remove("active");
                detailsPane.style.maxHeight = "0px";
            } else {
                toggleBtn.classList.add("active");
                // Calcular la altura real del contenido para animar suavemente
                detailsPane.style.maxHeight = detailsPane.scrollHeight + "px";
            }
        });
    }
});
