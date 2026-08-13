'use strict';

/*
 * Generación de Cotización y Remisión en PDF
 * -------------------------------------------
 * A diferencia del Word (que reutiliza tu plantilla .docx tal cual), un PDF
 * no se puede "clonar" de esa forma en el navegador, así que aquí se vuelve
 * a dibujar el membrete (logo, franja lateral, recuadro negro, título,
 * tabla y pie de página) usando jsPDF + jspdf-autotable, tomando las
 * medidas, colores y proporciones exactas de tus documentos de ejemplo.
 */

const PDF_PAGE = { width: 612, height: 792 }; // Carta (Letter) en puntos
const PDF_MARGIN = { left: 54, right: 54, top: 72, bottom: 72 };
const PDF_COLORS = {
  title: [255, 0, 0],
  yellow: [255, 255, 0],
  sideBar: [217, 221, 28],
  blackBox: [0, 0, 0],
  headerFill: [225, 225, 225],
  text: [24, 34, 48],
  muted: [102, 112, 133],
  border: [140, 140, 140]
};

const COTIZACION_COLUMNS = [
  'NP', 'LOTE', 'CANT.', 'UNIDAD DE\nMEDIDA', 'DESCRIPCION DEL INSUMO',
  'MARCA', 'PRECIO', 'IVA\n%', 'CANT.\nIVA', 'SUBTOTAL', 'TOTAL'
];
const COTIZACION_WIDTHS = [14, 19, 33, 55, 178.7, 48, 27, 18, 39, 42, 30.3];

const REMISION_COLUMNS = ['NP', 'LOTE', 'CANTIDAD', 'UNIDAD DE\nMEDIDA', 'DESCRIPCION  DEL INSUMO'];
const REMISION_WIDTHS = [17.8, 25.8, 46.9, 56, 229.1];

const COMPANY_LINES = [
  'NIMBU COMERCIALIZADORA DE PRODUCTOS Y SERVICIOS, S.A. DE C.V.',
  'RFC: NCP191228PT1',
  'DOMICILIO: 15 A CALLE ORIENTE NORTE NO. INT. A NO. EXT. 146, BARRIO HIDALGO, TUXTLA GUTIERREZ, CHIAPAS. C.P. 29040'
];
const COMPANY_TEXT_MAX_WIDTH = 330; // deja espacio antes del logo (que empieza en x=400)

const FOOTER_LINES = [
  'NIMBU COMERCIALIZADORA DE PRODUCTOS Y SERVICIOS, S.A. DE C.V.',
  'RFC: NCP191228PT1',
  'DOMICILIO: 15 A CALLE ORIENTE NORTE NO. INT. A NO. EXT. 146, BARRIO',
  'HIDALGO, TUXTLA GUTIERREZ, CHIAPAS. C.P. 29040',
  'nimbuservicios@gmail.com'
];

function pdfCotizacionRow(product, np) {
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

function pdfRemisionRow(product, np) {
  const productState = state.get(product.id);
  const quantity = quantityValue(productState?.quantity);
  return [String(np), String(product.id), String(quantity), product.unit, product.description];
}

function buildPdfBody(groups, columnCount, buildRow) {
  const body = [];
  let np = 1;
  groups.forEach((group) => {
    body.push([{
      content: group.label,
      colSpan: columnCount,
      styles: {
        fillColor: PDF_COLORS.yellow,
        textColor: [0, 0, 0],
        fontStyle: 'bold',
        halign: 'center',
        fontSize: 9,
        cellPadding: 3
      }
    }]);
    group.products.forEach((product) => {
      body.push(buildRow(product, np));
      np += 1;
    });
  });
  return body;
}

function drawRepeatingChrome(doc) {
  // Franja lateral izquierda
  doc.setFillColor(...PDF_COLORS.sideBar);
  doc.rect(0, 0, 14, PDF_PAGE.height, 'F');

  // Logo pequeño (arriba a la izquierda)
  doc.addImage(`data:image/png;base64,${NIMBU_LOGO_PNG_BASE64}`, 'PNG', 40, 14, 46, 46);

  // Recuadro negro (arriba a la derecha, elemento del membrete original)
  doc.setFillColor(...PDF_COLORS.blackBox);
  doc.rect(295, 10, 282, 40, 'F');

  // Pie de página: datos de la empresa + logo
  const footerTop = PDF_PAGE.height - 58;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(6.6);
  doc.setTextColor(...PDF_COLORS.text);
  FOOTER_LINES.forEach((line, index) => {
    doc.text(line, 54, footerTop + index * 8.2);
  });
  doc.addImage(`data:image/png;base64,${NIMBU_LOGO_PNG_BASE64}`, 'PNG', PDF_PAGE.width - 90, footerTop - 8, 40, 40);
}

function drawPage1Header(doc, { titleLabel, folio, ciudad, fecha }) {
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.6);
  doc.setTextColor(...PDF_COLORS.text);
  let companyLineY = 104;
  COMPANY_LINES.forEach((line) => {
    const wrappedLines = doc.splitTextToSize(line, COMPANY_TEXT_MAX_WIDTH);
    wrappedLines.forEach((wrappedLine) => {
      doc.text(wrappedLine, 54, companyLineY);
      companyLineY += 11;
    });
  });

  doc.addImage(`data:image/png;base64,${NIMBU_LOGO_PNG_BASE64}`, 'PNG', 400, 90, 60, 60);

  doc.setFont('helvetica', 'bold');
  doc.setTextColor(...PDF_COLORS.title);
  doc.setFontSize(19);
  doc.text(titleLabel, PDF_PAGE.width / 2, 188, { align: 'center' });
  doc.text(String(folio), PDF_PAGE.width / 2, 211, { align: 'center' });
  doc.text(String(ciudad), PDF_PAGE.width / 2, 234, { align: 'center' });
  doc.setFontSize(15);
  doc.text(String(fecha), PDF_PAGE.width / 2, 254, { align: 'center' });
}

function ensureSpace(doc, y, needed) {
  if (y + needed <= PDF_PAGE.height - PDF_MARGIN.bottom) return y;
  doc.addPage();
  drawRepeatingChrome(doc);
  return 100;
}

function drawSignatureBlock(doc, y, { label1, label2 }) {
  let cursorY = ensureSpace(doc, y, 90);
  doc.setDrawColor(...PDF_COLORS.text);
  doc.setLineWidth(0.6);
  doc.line(70, cursorY + 46, 260, cursorY + 46);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(...PDF_COLORS.text);
  doc.text(label1.name, 165, cursorY + 58, { align: 'center' });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.2);
  doc.text(label1.role, 165, cursorY + 68, { align: 'center' });
  doc.text(label1.company, 165, cursorY + 77, { align: 'center', maxWidth: 190 });

  if (label2) {
    doc.line(360, cursorY + 46, 550, cursorY + 46);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.5);
    const lines = doc.splitTextToSize(label2, 190);
    lines.forEach((line, index) => doc.text(line, 455, cursorY + 60 + index * 11, { align: 'center' }));
  }
  return cursorY + 90;
}

function newJsPdfDoc() {
  const { jsPDF } = window.jspdf;
  return new jsPDF({ unit: 'pt', format: 'letter', compress: true });
}

function runAutoTable(doc, { columns, widths, body, startY, tableWidth, marginLeft }) {
  const columnStyles = {};
  widths.forEach((w, index) => { columnStyles[index] = { cellWidth: w }; });
  doc.autoTable({
    head: [columns],
    body,
    startY,
    theme: 'grid',
    tableWidth: tableWidth || 'auto',
    margin: { left: marginLeft ?? PDF_MARGIN.left, right: PDF_MARGIN.right, top: 100, bottom: 92 },
    styles: {
      font: 'helvetica',
      fontSize: 6.6,
      cellPadding: 2,
      lineColor: PDF_COLORS.border,
      lineWidth: 0.5,
      textColor: PDF_COLORS.text,
      valign: 'middle',
      overflow: 'linebreak'
    },
    headStyles: {
      fillColor: PDF_COLORS.headerFill,
      textColor: PDF_COLORS.text,
      fontStyle: 'bold',
      halign: 'center',
      fontSize: 6.8
    },
    columnStyles,
    didDrawPage: () => drawRepeatingChrome(doc)
  });
  return doc.lastAutoTable.finalY;
}

async function generateCotizacionPdf({ numero, ciudad, fecha }) {
  const groups = groupSelectedByCategory();
  if (groups.length === 0) {
    showToast('Selecciona al menos un producto.', true);
    return;
  }
  if (!window.jspdf || !window.jspdf.jsPDF) {
    showToast('No se encontró el componente local para generar PDF. Verifica que jspdf.umd.min.js esté junto a index.html.', true);
    return;
  }
  setLoading(true);
  try {
    const doc = newJsPdfDoc();
    drawRepeatingChrome(doc);
    drawPage1Header(doc, { titleLabel: 'COTIZACIÓN', folio: numero, ciudad, fecha });
    const body = buildPdfBody(groups, COTIZACION_COLUMNS.length, pdfCotizacionRow);

    const totalText = moneyFormatter.format(estimatedTotal());
    body.push([
      { content: '', colSpan: 9, styles: { lineWidth: 0 } },
      {
        content: totalText,
        colSpan: 2,
        styles: {
          fillColor: PDF_COLORS.yellow,
          textColor: [0, 0, 0],
          fontStyle: 'bold',
          halign: 'center',
          fontSize: 11,
          lineWidth: 0.6
        }
      }
    ]);

    const finalY = runAutoTable(doc, {
      columns: COTIZACION_COLUMNS,
      widths: COTIZACION_WIDTHS,
      body,
      startY: 272
    });

    drawSignatureBlock(doc, finalY + 24, {
      label1: {
        name: 'LORENZO MENDOZA GONZALEZ',
        role: 'REPRESENTANTE LEGAL',
        company: 'NIMBU COMERCIALIZADORA DE PRODUCTOS Y SERVICIOS, S.A. DE C.V.'
      }
    });

    const blob = doc.output('blob');
    const token = safeFileToken(numero) || new Date().toISOString().slice(0, 10);
    triggerDownload(blob, `COTIZACION_NIMBU_${token}.pdf`);
    showToast('Cotización en PDF generada correctamente.');
  } catch (error) {
    console.error(error);
    showToast(`No fue posible generar el PDF de la cotización: ${error.message}`, true);
  } finally {
    setLoading(false);
  }
}

async function generateRemisionPdf({ numero, ciudad, fecha, recibe }) {
  const groups = groupSelectedByCategory();
  if (groups.length === 0) {
    showToast('Selecciona al menos un producto.', true);
    return;
  }
  if (!window.jspdf || !window.jspdf.jsPDF) {
    showToast('No se encontró el componente local para generar PDF. Verifica que jspdf.umd.min.js esté junto a index.html.', true);
    return;
  }
  setLoading(true);
  try {
    const doc = newJsPdfDoc();
    drawRepeatingChrome(doc);
    drawPage1Header(doc, { titleLabel: 'REMISIÓN DE ENTREGA', folio: numero, ciudad, fecha });
    const body = buildPdfBody(groups, REMISION_COLUMNS.length, pdfRemisionRow);

    const tableWidth = REMISION_WIDTHS.reduce((sum, w) => sum + w, 0);
    const marginLeft = PDF_MARGIN.left + (PDF_PAGE.width - PDF_MARGIN.left - PDF_MARGIN.right - tableWidth) / 2;

    const finalY = runAutoTable(doc, {
      columns: REMISION_COLUMNS,
      widths: REMISION_WIDTHS,
      body,
      startY: 272,
      tableWidth,
      marginLeft
    });

    const recibeLabel = recibe ? `RECIBE POR PARTE DE ${recibe.toUpperCase()}` : 'RECIBE POR PARTE DE:';
    drawSignatureBlock(doc, finalY + 24, {
      label1: {
        name: 'LORENZO MENDOZA GONZALEZ',
        role: 'REPRESENTANTE LEGAL',
        company: 'NIMBU COMERCIALIZADORA DE PRODUCTOS Y SERVICIOS, S.A. DE C.V.'
      },
      label2: recibeLabel
    });

    const blob = doc.output('blob');
    const token = safeFileToken(numero) || new Date().toISOString().slice(0, 10);
    triggerDownload(blob, `REMISION_NIMBU_${token}.pdf`);
    showToast('Remisión en PDF generada correctamente.');
  } catch (error) {
    console.error(error);
    showToast(`No fue posible generar el PDF de la remisión: ${error.message}`, true);
  } finally {
    setLoading(false);
  }
}
