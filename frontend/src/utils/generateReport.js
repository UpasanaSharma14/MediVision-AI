import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

export const generateReport = (result) => {
  const doc = new jsPDF();

  doc.setFontSize(22);
  doc.text("MediVision AI", 20, 20);

  doc.setFontSize(14);
  doc.text("AI Pneumonia Detection Report", 20, 32);

  autoTable(doc, {
    startY: 45,
    head: [["Field", "Value"]],
    body: [
      ["Prediction", result.prediction],
      ["Confidence", `${result.confidence}%`],
      ["Model", "ResNet50"],
      ["Severity", "Moderate"],
      ["Date", new Date().toLocaleDateString()],
      ["Time", new Date().toLocaleTimeString()],
    ],
  });

  doc.setFontSize(12);
  doc.text(
    "This report is AI-generated and should not replace professional medical advice.",
    20,
    doc.lastAutoTable.finalY + 20
  );

  doc.save("MediVision_Report.pdf");
};