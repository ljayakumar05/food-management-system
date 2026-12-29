 
import { jsPDF } from 'jspdf';

// ===== Generate PDF Bill =====

export const generateBill = ({
    cart,
    totalAmount,
    discount,
    discountAmount,
    grandTotal,
    paymentMethod,
    cashReceived,
    balanceAmount
}) => {

    // ===== PDF Settings =====

    const pageWidth = 80;
    const margin = 5;

    const doc = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: [pageWidth, 297]
    });

    let y = 10;

    const billNumber = `INV-${Date.now()}`;

    const date = new Date().toLocaleString('en-IN');

    // ===== Helper Functions =====

    const drawLine = () => {
        doc.line(margin, y, pageWidth - margin, y);
        y += 5;
    };

    const addRow = (label, value) => {

        doc.text(label, margin, y);

        doc.text(
            String(value),
            pageWidth - margin,
            y,
            { align: 'right' }
        );

        y += 5;
    };

    // ===== Restaurant Heading =====

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(13);

    doc.text(
        'FOOD RESTAURANT',
        pageWidth / 2,
        y,
        { align: 'center' }
    );

    y += 6;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);

    doc.text(
        'Chennai, Tamil Nadu',
        pageWidth / 2,
        y,
        { align: 'center' }
    );

    y += 5;

    doc.text(
        'SALES RECEIPT',
        pageWidth / 2,
        y,
        { align: 'center' }
    );

    y += 5;

    drawLine();

    // ===== Bill Information =====

    doc.setFontSize(8);

    doc.text(`Bill No: ${billNumber}`, margin, y);
    y += 5;

    doc.text(`Date: ${date}`, margin, y);
    y += 5;

    drawLine();

    // ===== Table Heading =====

    const drawTableHeading = () => {

        doc.setFont('helvetica', 'bold');

        doc.text('Item', margin, y);
        doc.text('Qty', 48, y);

        doc.text('Amount', 75, y, {
            align: 'right'
        });

        y += 5;

        doc.setFont('helvetica', 'normal');
    };

    drawTableHeading();

    // ===== Food Items =====

    cart.forEach((item) => {

        const itemTotal = item.price * item.quantity;

        const nameLines = doc.splitTextToSize(
            item.name,
            39
        );

        const rowHeight = Math.max(
            6,
            nameLines.length * 4 + 2
        );

        // Add page for long orders

        if (y + rowHeight > 280) {

            doc.addPage();
            y = 10;

            drawTableHeading();
        }

        doc.text(nameLines, margin, y);

        doc.text(
            String(item.quantity),
            48,
            y
        );

        doc.text(
            itemTotal.toFixed(2),
            75,
            y,
            { align: 'right' }
        );

        y += rowHeight;
    });

    // ===== Check Summary Space =====

    if (y > 235) {
        doc.addPage();
        y = 10;
    }

    drawLine();

    // ===== Billing Summary =====

    addRow(
        'Subtotal',
        totalAmount.toFixed(2)
    );

    addRow(
        `Discount (${discount}%)`,
        discountAmount.toFixed(2)
    );

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);

    addRow(
        'Grand Total',
        `Rs. ${grandTotal.toFixed(2)}`
    );

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);

    drawLine();

    // ===== Payment Details =====

    addRow('Payment Method', paymentMethod);

    if (paymentMethod === 'Cash') {

        addRow(
            'Cash Received',
            Number(cashReceived).toFixed(2)
        );

        addRow(
            'Balance Amount',
            balanceAmount.toFixed(2)
        );
    }

    drawLine();

    // ===== Footer =====

    doc.text(
        'Thank you! Visit again.',
        pageWidth / 2,
        y,
        { align: 'center' }
    );

    // ===== Download PDF =====

    doc.save(`${billNumber}.pdf`);
};
