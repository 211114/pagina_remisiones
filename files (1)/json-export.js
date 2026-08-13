'use strict';

/*
 * Exporta / importa SOLO los productos seleccionados en formato JSON.
 * -----------------------------------------------------------------
 * Exportar: descarga un .json con la lista de productos que tienes en
 * el panel derecho (id, descripción, lote/SKU, unidad, marca y
 * cantidad), en el mismo orden en que aparecen.
 *
 * Importar: lee un .json generado por este mismo botón (desde este
 * dispositivo u otro) y reconstruye la selección completa: limpia lo
 * que tengas seleccionado y vuelve a marcar los productos del archivo,
 * respetando el orden y las cantidades guardadas. Los productos se
 * reconocen por su "id" contra el catálogo actual (PRODUCTS); si algún
 * id ya no existe en el catálogo, se omite y se avisa.
 */

const SELECTION_JSON_VERSION = 1;

function buildSelectionJson() {
  const products = selectedProducts().map((product) => {
    const productState = state.get(product.id);
    return {
      id: product.id,
      description: product.description,
      loteSku: lotLabel(product),
      unit: product.unit,
      brand: product.brand,
      quantity: quantityValue(productState?.quantity)
    };
  });
  return {
    app: 'Selector NIMBU',
    version: SELECTION_JSON_VERSION,
    exportedAt: new Date().toISOString(),
    productCount: products.length,
    products
  };
}

function exportSelectionJson() {
  const chosen = selectedProducts();
  if (chosen.length === 0) {
    showToast('Selecciona al menos un producto.', true);
    return;
  }
  const payload = buildSelectionJson();
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const date = new Date().toISOString().slice(0, 10);
  triggerDownload(blob, `SELECCION_NIMBU_${date}.json`);
  showToast(`JSON generado con ${chosen.length} ${chosen.length === 1 ? 'producto seleccionado' : 'productos seleccionados'}.`);
}

function applySelectionFromJson(payload) {
  if (!payload || !Array.isArray(payload.products)) {
    throw new Error('El archivo JSON no tiene el formato esperado (falta "products").');
  }

  // Se parte de una selección vacía para que el JSON importado
  // reemplace por completo la selección actual (evita mezclar restos
  // de la selección previa con la del archivo).
  selectedOrder.splice(0, selectedOrder.length);
  state.forEach((productState) => {
    productState.selected = false;
    productState.quantity = 1;
  });

  let imported = 0;
  let skipped = 0;

  payload.products.forEach((entry) => {
    const id = Number(entry?.id);
    const productState = state.get(id);
    if (!productById.has(id) || !productState) {
      skipped += 1;
      return;
    }
    productState.selected = true;
    productState.quantity = quantityValue(entry.quantity);
    selectedOrder.push(id);
    imported += 1;
  });

  renderAll();

  if (imported === 0) {
    showToast('No se pudo importar ningún producto: ningún ID coincide con el catálogo actual.', true);
  } else if (skipped > 0) {
    showToast(`Se importaron ${imported} productos. ${skipped} no se reconocieron (no existen en el catálogo actual).`);
  } else {
    showToast(`Se importaron ${imported} ${imported === 1 ? 'producto' : 'productos'} desde el JSON.`);
  }
}

function importSelectionJsonFromFile(file) {
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const payload = JSON.parse(String(reader.result));
      applySelectionFromJson(payload);
    } catch (error) {
      console.error(error);
      showToast(`No fue posible leer el archivo JSON: ${error.message}`, true);
    }
  };
  reader.onerror = () => {
    showToast('No fue posible leer el archivo seleccionado.', true);
  };
  reader.readAsText(file, 'utf-8');
}

const jsonExportBtn = document.getElementById('exportJsonBtn');
const jsonImportBtn = document.getElementById('importJsonBtn');
const jsonImportInput = document.getElementById('jsonImportInput');

jsonExportBtn.addEventListener('click', exportSelectionJson);

jsonImportBtn.addEventListener('click', () => jsonImportInput.click());

jsonImportInput.addEventListener('change', (event) => {
  const file = event.target.files && event.target.files[0];
  importSelectionJsonFromFile(file);
  jsonImportInput.value = '';
});
