// frontend/src/utils/exportUtils.js
import * as XLSX from 'xlsx';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

/**
 * Exporta datos a un archivo Excel (.xlsx)
 * @param {Array} data - Lista de objetos a exportar
 * @param {string} filename - Nombre del archivo (sin extensión)
 */
export const exportToExcel = (data, filename) => {
  if (!data || data.length === 0) {
    alert('No hay datos para exportar');
    return;
  }
  const ws = XLSX.utils.json_to_sheet(data);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'Reporte');
  XLSX.writeFile(wb, `${filename}.xlsx`);
};

/**
 * Exporta datos a un archivo PDF con tabla
 * @param {Array} data - Lista de objetos a exportar
 * @param {Array} columns - Array de strings con los nombres de las propiedades a mostrar
 * @param {string} title - Título del reporte
 */
export const exportToPDF = (data, columns, title) => {
  if (!data || data.length === 0) {
    alert('No hay datos para exportar');
    return;
  }
  const doc = new jsPDF();
  doc.text(title, 14, 10);
  
  // Mapear data a array de arrays según las columnas
  const body = data.map(row => columns.map(col => row[col] || ''));
  
  autoTable(doc, {
    head: [columns],
    body: body,
    startY: 20,
    theme: 'striped',
    headStyles: { fillColor: [41, 128, 185] }
  });
  
  doc.save(`${title}.pdf`);
};