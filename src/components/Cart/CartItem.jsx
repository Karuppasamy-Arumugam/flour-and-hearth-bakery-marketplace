import React from 'react';
import { useCart } from '../../context/CartContext';
import { Plus, Minus, Trash2 } from 'lucide-react';
import ImageWithFallback from '../UI/ImageWithFallback';

export default function CartItem({ item }) {
  const { updateQuantity, removeFromCart } = useCart();
  const { product, quantity } = item;

  return (
    <div className="d-flex align-items-center gap-3 py-3 border-bottom" style={{ borderColor: 'var(--color-border)' }}>
      {/* Product Thumbnail */}
      <div style={{ width: 68, height: 68, borderRadius: 12, overflow: 'hidden', flexShrink: 0 }}>
        <ImageWithFallback
          src={product.image}
          alt={product.name}
          aspectRatio="1/1"
        />
      </div>

      {/* Product & Vendor Info */}
      <div className="flex-grow-1 overflow-hidden">
        <span className="small text-muted d-block text-truncate" style={{ fontSize: '0.72rem', color: '#C87D38', fontWeight: 600 }}>
          {product.vendorName}
        </span>
        <h6 className="font-serif fw-bold mb-1 text-truncate" style={{ fontSize: '0.94rem' }}>
          {product.name}
        </h6>
        <div className="d-flex align-items-center justify-content-between">
          <span className="fw-bold" style={{ fontSize: '0.92rem', color: '#2C1810' }}>
            ${(product.price * quantity).toFixed(2)}
          </span>
          <span className="text-muted" style={{ fontSize: '0.74rem' }}>
            (${product.price.toFixed(2)} ea)
          </span>
        </div>
      </div>

      {/* Quantity Stepper & Remove */}
      <div className="d-flex flex-column align-items-end gap-2 flex-shrink-0">
        <button
          onClick={() => removeFromCart(product.id)}
          className="btn btn-link p-0 text-muted"
          style={{ fontSize: '0.74rem' }}
          aria-label={`Remove ${product.name} from cart`}
        >
          <Trash2 size={15} color="#9C2A44" />
        </button>

        <div className="qty-stepper" style={{ padding: '2px 4px' }}>
          <button
            onClick={() => updateQuantity(product.id, quantity - 1)}
            aria-label="Decrease quantity"
          >
            <Minus size={12} />
          </button>
          <span style={{ fontSize: '0.85rem', minWidth: 20 }}>{quantity}</span>
          <button
            onClick={() => updateQuantity(product.id, quantity + 1)}
            aria-label="Increase quantity"
          >
            <Plus size={12} />
          </button>
        </div>
      </div>
    </div>
  );
}
