import React, { useState } from "react";
import { jsPDF } from "jspdf";

const ImageToPdf = () => {
  const [image, setImage] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();

      reader.onloadend = () => {
        const result = reader.result;
        if (typeof result === "string") {
          setImage(result);
        }
      };

      reader.readAsDataURL(file);
    }
  };

  const generatePDF = () => {
  if (!image) {
    alert('Something went wrong.');
    return;
  }

  const pdf = new jsPDF();
  
  const imgProperties = pdf.getImageProperties(image);
  
  const pdfWidth = pdf.internal.pageSize.getWidth();
  const pdfHeight = pdf.internal.pageSize.getHeight();

  const ratio = imgProperties.width / imgProperties.height;

  const finalWidth = pdfWidth - 20; 
  const finalHeight = finalWidth / ratio; 

  let printWidth = finalWidth;
  let printHeight = finalHeight;

  if (finalHeight > pdfHeight - 20) {
      printHeight = pdfHeight - 20;
      printWidth = printHeight * ratio;
  }

  const xOffset = (pdfWidth - printWidth) / 2;
  const yOffset = (pdfHeight - printHeight) / 2;

  pdf.addImage(image, 'JPEG', xOffset, yOffset, printWidth, printHeight);
  pdf.save("converted_image.pdf");
};

  return (
    <div>
      <input type="file" accept="image/*" onChange={handleFileChange} id="inp"/>
      <label htmlFor="inp">Upload your Image here</label>
      {image && <button onClick={generatePDF}>Download PDF</button>}
    </div>
  );
};

export default ImageToPdf;
