import React from 'react';
import { X, ShoppingCart, Shield, MapPin, Clock, Layers } from 'lucide-react';
import { Product } from '@/types';

interface Props {
  artifact: Product;
  onClose: () => void;
  onAddToCart: (a: Product) => void;
  added: boolean;
}

const conditionColor: Record<string, string> = {
  Excellent: '#4CAF50',
  Good: '#8BC34A',
  Fair: '#FF9800',
  Restored: '#9C27B0',
};

const ArtifactDetail: React.FC<Props> = ({ artifact, onClose, onAddToCart, added }) => (
  <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in">
    <div className="absolute inset-0 bg-[#2C1810]/70 backdrop-blur-sm" onClick={onClose} />
    <div className="relative bg-[#FAF7F2] w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl">
      <button
        onClick={onClose}
        className="absolute top-4 right-4 z-10 p-2 bg-white/80 hover:bg-white transition-colors"
      >
        <X className="w-5 h-5 text-[#2C1810]" />
      </button>

      <div className="grid md:grid-cols-2">
        {/* Image */}
        <div className="relative bg-[#F0EAE0] aspect-square md:aspect-auto">
          <img
            src={artifact.image}
            alt={artifact.name.en}
            className="w-full h-full object-cover"
          />
          {artifact.isSample && (
            <span className="absolute top-4 left-4 badge-sample">Sample Piece</span>
          )}
        </div>

        {/* Details */}
        <div className="p-8 flex flex-col">
          <p className="section-label">{artifact.category.replace('-', ' ')}</p>
          <h2 className="font-serif text-3xl text-[#2C1810] leading-tight mb-2">{artifact.name.en}</h2>
          <div className="divider-gold mx-0 mb-6" />

          <div className="grid grid-cols-2 gap-4 mb-6 text-sm">
            <div className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-[#D4AF37] mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-[10px] tracking-widest uppercase text-[#2C1810]/40 mb-0.5">Origin</p>
                <p className="text-[#2C1810] font-medium">{artifact.origin}</p>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <Clock className="w-4 h-4 text-[#D4AF37] mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-[10px] tracking-widest uppercase text-[#2C1810]/40 mb-0.5">Age</p>
                <p className="text-[#2C1810] font-medium">{artifact.age}</p>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <Layers className="w-4 h-4 text-[#D4AF37] mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-[10px] tracking-widest uppercase text-[#2C1810]/40 mb-0.5">Material</p>
                <p className="text-[#2C1810] font-medium">{artifact.material}</p>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <Shield className="w-4 h-4 text-[#D4AF37] mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-[10px] tracking-widest uppercase text-[#2C1810]/40 mb-0.5">Condition</p>
                <p className="font-medium flex items-center" style={{ color: conditionColor[artifact.condition || 'Good'] }}>
                  <span className="condition-dot" style={{ backgroundColor: conditionColor[artifact.condition || 'Good'] }} />
                  {artifact.condition}
                </p>
              </div>
            </div>
          </div>

          {artifact.story && (
            <div className="mb-6">
              <p className="text-[10px] tracking-widest uppercase text-[#2C1810]/40 mb-2">The Story</p>
              <p className="text-sm text-[#2C1810]/70 leading-relaxed">{artifact.story}</p>
            </div>
          )}

          <div className="mt-auto">
            <div className="flex items-baseline gap-2 mb-4">
              <span className="font-serif text-3xl text-[#2C1810]">{artifact.price.toLocaleString()}</span>
              <span className="text-sm text-[#2C1810]/50">ETB</span>
            </div>
            <button
              onClick={() => onAddToCart(artifact)}
              className={`w-full flex items-center justify-center gap-2 py-4 text-sm tracking-widest uppercase font-medium transition-all duration-300 ${
                added
                  ? 'bg-[#4CAF50] text-white border border-[#4CAF50]'
                  : 'btn-gold'
              }`}
            >
              <ShoppingCart className="w-4 h-4" />
              {added ? 'Added to Cart' : 'Add to Cart'}
            </button>
            <p className="text-center text-xs text-[#2C1810]/40 mt-3 tracking-wider">
              Authenticity certificate included
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
);

export default ArtifactDetail;
