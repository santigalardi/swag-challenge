import 'jspdf-autotable';
import jsPDF from 'jspdf';
import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Product } from '../types/Product';
import { products } from '../data/products';
import './QuotationForm.css';

const QuotationForm = () => {
  const { productId } = useParams<{ productId: string }>();
  const navigate = useNavigate();
  const [product, setProduct] = useState<Product | undefined>(undefined);
  const [companyName, setCompanyName] = useState('');
  const [cuit, setCuit] = useState('');
  const [address, setAddress] = useState('');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (productId) {
      const found = products.find((p) => p.id.toString() === productId);
      setProduct(found);
    }
  }, [productId]);

  const getUnitPrice = () => {
    if (!product) return 0;
    if (!product.priceBreaks || product.priceBreaks.length === 0)
      return product.basePrice;

    const sortedBreaks = product.priceBreaks.sort(
      (a, b) => a.minQty - b.minQty,
    );
    let price = product.basePrice;
    for (const b of sortedBreaks) {
      if (quantity >= b.minQty) price = b.price;
    }
    return price;
  };

  const unitPrice = getUnitPrice();
  const totalPrice = unitPrice * quantity;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!product) return;

    const doc = new jsPDF();

    // Encabezado
    doc.setFontSize(18);
    doc.setFont('helvetica', 'bold');
    doc.text('Cotización', 14, 20);

    const today = new Date();
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text(
      `Fecha: ${today.toLocaleDateString()} ${today.toLocaleTimeString()}`,
      150,
      20,
      { align: 'right' },
    );

    // Separador
    doc.setDrawColor(200);
    doc.setLineWidth(0.5);
    doc.line(14, 25, 196, 25);

    // Datos de la empresa
    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.text('Datos de la empresa', 14, 32);

    doc.setFont('helvetica', 'normal');
    doc.text(`Nombre: ${companyName}`, 14, 40);
    doc.text(`CUIT: ${cuit}`, 14, 46);
    doc.text(`Dirección: ${address}`, 14, 52);

    // Separador
    doc.setDrawColor(200);
    doc.line(14, 58, 196, 58);

    // Datos del producto
    doc.setFont('helvetica', 'bold');
    doc.text('Producto cotizado', 14, 64);
    doc.setFont('helvetica', 'normal');
    doc.text(`Nombre: ${product.name}`, 14, 72);
    doc.text(`Cantidad: ${quantity}`, 14, 78);
    doc.text(
      `Precio unitario: ${unitPrice.toLocaleString('es-CL', {
        style: 'currency',
        currency: 'CLP',
      })}`,
      14,
      84,
    );
    doc.text(
      `Precio total: ${totalPrice.toLocaleString('es-CL', {
        style: 'currency',
        currency: 'CLP',
      })}`,
      14,
      90,
    );

    // Separador final
    doc.setDrawColor(200);
    doc.line(14, 96, 196, 96);

    // Footer
    doc.setFontSize(10);
    doc.setFont('helvetica', 'italic');
    doc.text('Gracias por su preferencia', 105, 280, { align: 'center' });

    // Guardar PDF
    doc.save(`cotizacion-${product.name}.pdf`);
  };

  return (
    <div className="container">
      <div className="page-header">
        <div className="page-info">
          <h1 className="page-title h2">Simulador de Cotización</h1>
          {product && (
            <p className="page-subtitle p1">Producto: {product.name}</p>
          )}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="modal-form">
        <div className="form-group">
          <label className="form-label">Nombre de la empresa</label>
          <input
            type="text"
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            className="form-input"
            required
          />
        </div>

        <div className="form-group">
          <label className="form-label">CUIT</label>
          <input
            type="text"
            value={cuit}
            onChange={(e) => setCuit(e.target.value)}
            className="form-input"
            required
          />
        </div>

        <div className="form-group">
          <label className="form-label">Dirección</label>
          <input
            type="text"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            className="form-input"
            required
          />
        </div>

        <div className="form-group">
          <label className="form-label">Cantidad solicitada</label>
          <input
            type="number"
            value={quantity}
            min={1}
            onChange={(e) => setQuantity(Number(e.target.value))}
            className="form-input"
            required
          />
        </div>

        <div className="quotation-buttons">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => navigate(-1)}
          >
            Cancelar
          </button>
          <button type="submit" className="btn btn-primary">
            Generar Cotización (PDF)
          </button>
        </div>
      </form>
    </div>
  );
};

export default QuotationForm;
