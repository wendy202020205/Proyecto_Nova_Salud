import * as XLSX from 'xlsx';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

export const exportToExcel = (data, filename) => {
  const ws = XLSX.utils.json_to_sheet(data);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'Reporte');
  XLSX.writeFile(wb, `${filename}.xlsx`);
};

export const exportToPDF = (data, columns, title) => {
  const doc = new jsPDF();
  doc.text(title, 14, 10);
  autoTable(doc, {
    head: [columns],
    body: data.map(row => columns.map(col => row[col])),
    startY: 20,
  });
  doc.save(`${title}.pdf`);
};