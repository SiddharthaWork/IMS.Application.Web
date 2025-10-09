import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import html2canvas from 'html2canvas-pro';
import jsPDF from 'jspdf';



@Component({
  selector: 'app-sales-invoice',
  templateUrl: './sales-invoice.component.html',
  styleUrls: ['./sales-invoice.component.css']
})
export class SalesInvoiceComponent {

  constructor(
    public dialogRef: MatDialogRef<SalesInvoiceComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {}

  onClose(): void {
    this.dialogRef.close();
  }

  onPrint(): void {
    const invoiceElement = document.getElementById('invoice');
    if (invoiceElement) {
      html2canvas(invoiceElement, {
        scale: 2,
        backgroundColor: '#ffffff',
        width: invoiceElement.scrollWidth,
        height: invoiceElement.scrollHeight,
        scrollX: 0,
        scrollY: 0
      }).then((canvas: HTMLCanvasElement) => {
        const printWindow = window.open('', '_blank');
        if (printWindow) {
          const imageDataUrl = canvas.toDataURL('image/png', 1.0);
          
          printWindow.document.write(`
            <html>
              <head>
                <title>Invoice Print</title>
                <style>
                  body { 
                    margin: 0; 
                    padding: 10px; 
                    display: flex;
                    justify-content: center;
                    align-items: start;
                    min-height: 100vh;
                  }
                  img { 
                    max-width: 100%; 
                    height: auto; 
                    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
                  }
                  @media print {
                    body { 
                      margin: 0; 
                      padding: 0; 
                      min-height: auto;
                    }
                    img { 
                      width: 100%; 
                      height: auto; 
                      box-shadow: none;
                    }
                  }
                </style>
              </head>
              <body>
                <img src="${imageDataUrl}" alt="Invoice Screenshot" />
              </body>
            </html>
          `);
          printWindow.document.close();
          
          setTimeout(() => {
            printWindow.print();
            printWindow.close();
          }, 1000);
        }
      }).catch((error: any) => {
        console.error('Error capturing invoice screenshot:', error);
        window.print();
      });
    } else {
      console.error('Invoice element not found');
      window.print();
    }
  }

  onDownload(): void {
    const invoiceElement = document.getElementById('invoice');
    if (invoiceElement) {
      html2canvas(invoiceElement, {
        scale: 2,
        useCORS: true,
        allowTaint: true,
        backgroundColor: '#ffffff',
        width: invoiceElement.scrollWidth,
        height: invoiceElement.scrollHeight,
        scrollX: 0,
        scrollY: 0
      }).then((canvas: HTMLCanvasElement) => {
        const imgData = canvas.toDataURL('image/png', 1.0);
        
        const a4Width = 595.28; 
        const a4Height = 841.89; 
        
        const imgWidth = canvas.width;
        const imgHeight = canvas.height;
        
        const scaleX = a4Width / imgWidth;
        const scaledHeight = imgHeight * scaleX;
        
        const pdf = new jsPDF({
          orientation: 'portrait',
          unit: 'pt',
          format: 'a4'
        });
        
        if (scaledHeight <= a4Height) {
          pdf.addImage(imgData, 'PNG', 0, 0, a4Width, scaledHeight);
        } else {
          const pagesNeeded = Math.ceil(scaledHeight / a4Height);
          
          for (let i = 0; i < pagesNeeded; i++) {
            if (i > 0) {
              pdf.addPage();
            }
            
            const sourceY = (imgHeight / pagesNeeded) * i;
            const sourceHeight = imgHeight / pagesNeeded;
            
            const tempCanvas = document.createElement('canvas');
            const tempCtx = tempCanvas.getContext('2d');
            
            if (tempCtx) {
              tempCanvas.width = imgWidth;
              tempCanvas.height = sourceHeight;
              
              tempCtx.drawImage(canvas, 0, sourceY, imgWidth, sourceHeight, 0, 0, imgWidth, sourceHeight);
              
              const pageImgData = tempCanvas.toDataURL('image/png', 1.0);
              pdf.addImage(pageImgData, 'PNG', 0, 0, a4Width, a4Height);
            }
          }
        }
        
        const invoiceNumber = this.data.SalesOrderId || 'unknown';
        const currentDate = new Date().toISOString().split('T')[0]; 
        const filename = `Invoice-${invoiceNumber}-${currentDate}.pdf`;
        
        pdf.save(filename);
      }).catch((error: any) => {
        console.error('Error capturing invoice for download:', error);
        alert('Failed to download invoice. Please try again.');
      });
    } else {
      console.error('Invoice element not found');
      alert('Invoice content not found. Please try again.');
    }
  }
}
