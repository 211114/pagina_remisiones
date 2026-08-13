'use strict';

/*
 * Generación de Cotización y Remisión en Word (.docx)
 * ----------------------------------------------------
 * Misma filosofía que la generación de Excel en app.js: se parte de la
 * plantilla ORIGINAL de Word (embebida en base64 en word-template-*.js),
 * se abre con JSZip, se edita únicamente word/document.xml con
 * DOMParser/XMLSerializer y se vuelve a comprimir. Así se conserva el
 * membrete, los estilos, los bordes y el diseño exacto de la tabla,
 * porque las filas nuevas son clones de filas reales de la plantilla,
 * no texto escrito desde cero.
 */

const WORD_NS = 'http://schemas.openxmlformats.org/wordprocessingml/2006/main';

function parseWordXml(xml, filename) {
  const documentXml = new DOMParser().parseFromString(xml, 'application/xml');
  const parserError = documentXml.getElementsByTagName('parsererror')[0];
  if (parserError) throw new Error(`La plantilla contiene XML inválido en ${filename}.`);
  return documentXml;
}

function serializeWordXml(documentXml) {
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n${new XMLSerializer().serializeToString(documentXml.documentElement)}`;
}

function wordChildren(parent, localName) {
  return Array.from(parent.childNodes).filter(
    (node) => node.nodeType === 1 && node.localName === localName
  );
}

function firstDescendant(parent, localName) {
  const found = parent.getElementsByTagNameNS(WORD_NS, localName);
  return found.length ? found[0] : null;
}

// Word a veces divide el texto de una celda o párrafo en varios <w:r>/<w:t>
// (por revisiones, corrector ortográfico, etc.). Si solo reemplazamos el
// primero, los fragmentos restantes del valor original quedarían pegados
// al nuevo texto. Por eso limpiamos TODOS los <w:t> y dejamos el valor
// nuevo únicamente en el primero.
function setTextNodes(container, text) {
  const texts = Array.from(container.getElementsByTagNameNS(WORD_NS, 't'));
  if (!texts.length) return false;
  texts.forEach((node, index) => {
    node.textContent = index === 0 ? text : '';
    if (index === 0) {
      if (text === '' || /^\s/.test(text) || /\s$/.test(text)) {
        node.setAttribute('xml:space', 'preserve');
      } else {
        node.removeAttribute('xml:space');
      }
    }
  });
  return true;
}

function setCellText(tc, text) {
  if (!setTextNodes(tc, text)) {
    throw new Error('No se encontró el texto de una celda en la plantilla de Word.');
  }
}

function stripVolatileNodes(row) {
  Array.from(row.getElementsByTagNameNS(WORD_NS, 'bookmarkStart')).forEach((node) => node.remove());
  Array.from(row.getElementsByTagNameNS(WORD_NS, 'bookmarkEnd')).forEach((node) => node.remove());
}

function findParagraphByExactText(bodyEl, text) {
  const paragraphs = bodyEl.getElementsByTagNameNS(WORD_NS, 'p');
  for (const paragraph of Array.from(paragraphs)) {
    const run = firstDescendant(paragraph, 't');
    if (run && run.textContent === text) return paragraph;
  }
  return null;
}

function findParagraphStartingWith(bodyEl, prefix) {
  const paragraphs = bodyEl.getElementsByTagNameNS(WORD_NS, 'p');
  for (const paragraph of Array.from(paragraphs)) {
    const run = firstDescendant(paragraph, 't');
    if (run && run.textContent && run.textContent.trim().startsWith(prefix)) return paragraph;
  }
  return null;
}

function nextParagraph(paragraph) {
  let node = paragraph.nextSibling;
  while (node && !(node.nodeType === 1 && node.localName === 'p')) {
    node = node.nextSibling;
  }
  return node;
}

function setParagraphText(paragraph, text) {
  if (!setTextNodes(paragraph, text)) {
    throw new Error('No se encontró el texto de un párrafo del encabezado.');
  }
}

function getTable(documentXml) {
  const tbl = documentXml.getElementsByTagNameNS(WORD_NS, 'tbl')[0];
  if (!tbl) throw new Error('No se encontró la tabla de productos en la plantilla.');
  return tbl;
}

function isCategoryRow(tr) {
  const tcs = wordChildren(tr, 'tc');
  if (!tcs.length) return false;
  const tcPr = wordChildren(tcs[0], 'tcPr')[0];
  if (!tcPr) return false;
  const gridSpan = wordChildren(tcPr, 'gridSpan')[0];
  const shd = wordChildren(tcPr, 'shd')[0];
  return Boolean(gridSpan) && Boolean(shd) && shd.getAttributeNS(WORD_NS, 'fill') === 'FFFF00';
}

function rowHasVMerge(tr) {
  return wordChildren(tr, 'tc').some((tc) => {
    const tcPr = wordChildren(tc, 'tcPr')[0];
    return Boolean(tcPr) && wordChildren(tcPr, 'vMerge').length > 0;
  });
}

function findRowTemplates(rows) {
  const headerRow = rows[0];
  let categoryRowTemplate = null;
  let productRowTemplate = null;
  for (let index = 1; index < rows.length; index += 1) {
    if (isCategoryRow(rows[index])) {
      if (!categoryRowTemplate) categoryRowTemplate = rows[index];
    } else if (categoryRowTemplate && !productRowTemplate) {
      productRowTemplate = rows[index];
      break;
    }
  }
  if (!headerRow || !categoryRowTemplate || !productRowTemplate) {
    throw new Error('No se pudo interpretar la plantilla de Word (encabezado, categoría o producto).');
  }
  return { headerRow, categoryRowTemplate, productRowTemplate };
}

function findTotalRows(rows) {
  if (rows.length < 2) return null;
  const last = rows[rows.length - 1];
  const secondLast = rows[rows.length - 2];
  if (rowHasVMerge(last) && rowHasVMerge(secondLast)) {
    return { totalRowStart: secondLast, totalRowEnd: last };
  }
  return null;
}

function cotizacionRowValues(product, np) {
  const productState = state.get(product.id);
  const quantity = quantityValue(productState?.quantity);
  const taxAmount = roundResult(product.price * product.iva);
  const subtotal = roundResult(product.price + taxAmount);
  const total = roundResult(quantity * subtotal);
  return [
    String(np),
    String(product.id),
    String(quantity),
    product.unit,
    product.description,
    product.brand || 'NO APLICA',
    moneyFormatter.format(product.price),
    `${Math.round(product.iva * 100)}%`,
    moneyFormatter.format(taxAmount),
    moneyFormatter.format(subtotal),
    moneyFormatter.format(total)
  ];
}

function remisionRowValues(product, np) {
  const productState = state.get(product.id);
  const quantity = quantityValue(productState?.quantity);
  return [String(np), String(product.id), String(quantity), product.unit, product.description];
}

function rebuildDocumentTable(documentXml, options) {
  const { groups, buildRowValues, totalText, folio, ciudad, fecha, titleLabel, recibeText } = options;
  const body = documentXml.getElementsByTagNameNS(WORD_NS, 'body')[0];
  const tbl = getTable(documentXml);
  const rows = wordChildren(tbl, 'tr');
  const { headerRow, categoryRowTemplate, productRowTemplate } = findRowTemplates(rows);
  const totalRows = findTotalRows(rows);

  const categoryTemplate = categoryRowTemplate.cloneNode(true);
  const productTemplate = productRowTemplate.cloneNode(true);
  const totalStartTemplate = totalRows ? totalRows.totalRowStart.cloneNode(true) : null;
  const totalEndTemplate = totalRows ? totalRows.totalRowEnd.cloneNode(true) : null;

  rows.forEach((row) => tbl.removeChild(row));
  tbl.appendChild(headerRow);

  let np = 1;
  groups.forEach((group) => {
    const categoryRow = categoryTemplate.cloneNode(true);
    stripVolatileNodes(categoryRow);
    const categoryCells = wordChildren(categoryRow, 'tc');
    setCellText(categoryCells[0], group.label);
    tbl.appendChild(categoryRow);

    group.products.forEach((product) => {
      const productRow = productTemplate.cloneNode(true);
      stripVolatileNodes(productRow);
      const cells = wordChildren(productRow, 'tc');
      const values = buildRowValues(product, np);
      values.forEach((value, index) => setCellText(cells[index], value));
      tbl.appendChild(productRow);
      np += 1;
    });
  });

  if (totalRows && totalText !== undefined && totalText !== null) {
    const startRow = totalStartTemplate.cloneNode(true);
    const endRow = totalEndTemplate.cloneNode(true);
    const startCells = wordChildren(startRow, 'tc');
    setCellText(startCells[startCells.length - 1], totalText);
    tbl.appendChild(startRow);
    tbl.appendChild(endRow);
  }

  const titleParagraph = findParagraphByExactText(body, titleLabel);
  if (!titleParagraph) throw new Error('No se encontró el título del documento en la plantilla.');
  const folioParagraph = nextParagraph(titleParagraph);
  const cityParagraph = folioParagraph ? nextParagraph(folioParagraph) : null;
  const dateParagraph = cityParagraph ? nextParagraph(cityParagraph) : null;
  if (!folioParagraph || !cityParagraph || !dateParagraph) {
    throw new Error('No se encontraron los campos de número, ciudad y fecha en la plantilla.');
  }
  setParagraphText(folioParagraph, folio);
  setParagraphText(cityParagraph, ciudad);
  setParagraphText(dateParagraph, fecha);

  if (recibeText !== undefined) {
    const recibeParagraph = findParagraphStartingWith(body, 'RECIBE POR PARTE DE');
    if (recibeParagraph) {
      const label = recibeText ? `RECIBE POR PARTE DE ${recibeText.toUpperCase()}` : 'RECIBE POR PARTE DE:';
      setParagraphText(recibeParagraph, label);
    }
  }
}

async function buildWordBlob(templateBase64, options) {
  const zip = await JSZip.loadAsync(base64ToUint8Array(templateBase64));
  const documentPath = 'word/document.xml';
  if (!zip.file(documentPath)) throw new Error('La plantilla de Word no contiene word/document.xml.');
  const xml = await zip.file(documentPath).async('string');
  const documentXml = parseWordXml(xml, documentPath);
  rebuildDocumentTable(documentXml, options);
  zip.file(documentPath, serializeWordXml(documentXml));
  return zip.generateAsync({
    type: 'blob',
    compression: 'DEFLATE',
    compressionOptions: { level: 6 },
    mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
  });
}

function safeFileToken(value) {
  return String(value || '').replace(/[^0-9A-Za-z-]+/g, '_').replace(/^_+|_+$/g, '');
}

async function generateCotizacionDoc({ numero, ciudad, fecha }) {
  const groups = groupSelectedByCategory();
  if (groups.length === 0) {
    showToast('Selecciona al menos un producto.', true);
    return;
  }
  if (!window.JSZip) {
    showToast('No se encontró el componente local para generar el documento. Verifica que jszip.min.js esté junto a index.html.', true);
    return;
  }
  setLoading(true);
  try {
    const totalText = moneyFormatter.format(estimatedTotal());
    const output = await buildWordBlob(COTIZACION_TEMPLATE_BASE64, {
      groups,
      buildRowValues: cotizacionRowValues,
      totalText,
      folio: numero,
      ciudad,
      fecha,
      titleLabel: 'COTIZACIÓN'
    });
    const token = safeFileToken(numero) || new Date().toISOString().slice(0, 10);
    triggerDownload(output, `COTIZACION_NIMBU_${token}.docx`);
    showToast('Cotización generada correctamente, agrupada por categoría.');
  } catch (error) {
    console.error(error);
    showToast(`No fue posible generar la cotización: ${error.message}`, true);
  } finally {
    setLoading(false);
  }
}

async function generateRemisionDoc({ numero, ciudad, fecha, recibe }) {
  const groups = groupSelectedByCategory();
  if (groups.length === 0) {
    showToast('Selecciona al menos un producto.', true);
    return;
  }
  if (!window.JSZip) {
    showToast('No se encontró el componente local para generar el documento. Verifica que jszip.min.js esté junto a index.html.', true);
    return;
  }
  setLoading(true);
  try {
    const output = await buildWordBlob(REMISION_TEMPLATE_BASE64, {
      groups,
      buildRowValues: remisionRowValues,
      totalText: null,
      folio: numero,
      ciudad,
      fecha,
      titleLabel: 'REMISIÓN DE ENTREGA',
      recibeText: recibe
    });
    const token = safeFileToken(numero) || new Date().toISOString().slice(0, 10);
    triggerDownload(output, `REMISION_NIMBU_${token}.docx`);
    showToast('Remisión generada correctamente, agrupada por categoría.');
  } catch (error) {
    console.error(error);
    showToast(`No fue posible generar la remisión: ${error.message}`, true);
  } finally {
    setLoading(false);
  }
}

/* La ventana emergente para pedir número/ciudad/fecha vive en export-ui.js,
   que llama a generateCotizacionDoc/generateRemisionDoc de este archivo. */
