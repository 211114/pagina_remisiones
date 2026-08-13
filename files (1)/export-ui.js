'use strict';

/*
 * Cableado de la barra de exportación y del modal compartido.
 * Cada botón (Cotización Word/PDF, Remisión Word/PDF) abre el mismo
 * modal para pedir número/ciudad/fecha (y "recibe" en remisiones), y al
 * confirmar llama a la función de generación correspondiente:
 *   - generateCotizacionDoc / generateRemisionDoc   (word-export.js)
 *   - generateCotizacionPdf / generateRemisionPdf   (pdf-export.js)
 */

const docActionState = { docType: null, format: null };

const docModalElements = {
  overlay: document.getElementById('docModal'),
  title: document.getElementById('docModalTitle'),
  numero: document.getElementById('docNumero'),
  ciudad: document.getElementById('docCiudad'),
  fecha: document.getElementById('docFecha'),
  recibeWrap: document.getElementById('docRecibeWrap'),
  recibe: document.getElementById('docRecibe'),
  cancel: document.getElementById('docModalCancel'),
  confirm: document.getElementById('docModalConfirm')
};

const exportButtons = {
  cotizacionWord: document.getElementById('exportCotizacionBtn'),
  cotizacionPdf: document.getElementById('exportCotizacionPdfBtn'),
  remisionWord: document.getElementById('exportRemisionBtn'),
  remisionPdf: document.getElementById('exportRemisionPdfBtn')
};

const DOC_TITLES = {
  cotizacion: 'Datos de la cotización',
  remision: 'Datos de la remisión'
};

function todayForDateInput() {
  const now = new Date();
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

function formatDateEs(inputValue) {
  const [yyyy, mm, dd] = inputValue.split('-');
  return `${dd}/${mm}/${yyyy}`;
}

function openDocModal(docType, format) {
  if (selectedProducts().length === 0) {
    showToast('Selecciona al menos un producto.', true);
    return;
  }
  docActionState.docType = docType;
  docActionState.format = format;
  const formatLabel = format === 'pdf' ? ' (PDF)' : ' (Word)';
  docModalElements.title.textContent = DOC_TITLES[docType] + formatLabel;
  docModalElements.numero.value = '';
  docModalElements.ciudad.value = 'CHIAPA DE CORZO';
  docModalElements.fecha.value = todayForDateInput();
  docModalElements.recibe.value = '';
  docModalElements.recibeWrap.hidden = docType !== 'remision';
  docModalElements.overlay.hidden = false;
  docModalElements.numero.focus();
}

function closeDocModal() {
  docModalElements.overlay.hidden = true;
  docActionState.docType = null;
  docActionState.format = null;
}

exportButtons.cotizacionWord.addEventListener('click', () => openDocModal('cotizacion', 'word'));
exportButtons.cotizacionPdf.addEventListener('click', () => openDocModal('cotizacion', 'pdf'));
exportButtons.remisionWord.addEventListener('click', () => openDocModal('remision', 'word'));
exportButtons.remisionPdf.addEventListener('click', () => openDocModal('remision', 'pdf'));

docModalElements.cancel.addEventListener('click', closeDocModal);
docModalElements.overlay.addEventListener('click', (event) => {
  if (event.target === docModalElements.overlay) closeDocModal();
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !docModalElements.overlay.hidden) closeDocModal();
});

docModalElements.confirm.addEventListener('click', async () => {
  const numero = docModalElements.numero.value.trim();
  if (!numero) {
    showToast('Escribe el número de documento.', true);
    return;
  }
  const ciudad = (docModalElements.ciudad.value.trim() || 'CHIAPA DE CORZO').toUpperCase();
  const fecha = docModalElements.fecha.value ? formatDateEs(docModalElements.fecha.value) : '';
  const recibe = docModalElements.recibe.value.trim();
  const { docType, format } = docActionState;
  closeDocModal();

  if (docType === 'cotizacion' && format === 'word') {
    await generateCotizacionDoc({ numero, ciudad, fecha });
  } else if (docType === 'cotizacion' && format === 'pdf') {
    await generateCotizacionPdf({ numero, ciudad, fecha });
  } else if (docType === 'remision' && format === 'word') {
    await generateRemisionDoc({ numero, ciudad, fecha, recibe });
  } else if (docType === 'remision' && format === 'pdf') {
    await generateRemisionPdf({ numero, ciudad, fecha, recibe });
  }
});

/* ------------- Ajusta el espacio reservado para la barra inferior -------------
 * En vez de adivinar la altura de la barra con un número fijo, la medimos
 * de verdad (incluye cuando los botones pasan a dos líneas en pantallas
 * angostas) y esa medida es la que usa app-shell para no taparse con la
 * lista de productos. */
const exportBarEl = document.getElementById('exportBar');

function syncExportBarHeight() {
  const height = exportBarEl.hidden ? 0 : exportBarEl.getBoundingClientRect().height;
  document.documentElement.style.setProperty('--export-bar-height', `${Math.ceil(height)}px`);
}

if (window.ResizeObserver) {
  new ResizeObserver(syncExportBarHeight).observe(exportBarEl);
}
new MutationObserver(syncExportBarHeight).observe(exportBarEl, { attributes: true, attributeFilter: ['hidden'] });
window.addEventListener('resize', syncExportBarHeight);
syncExportBarHeight();
