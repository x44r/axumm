import React from 'react';
import { Product } from '@/types';

interface Props {
  artifact: Product;
  onView: (a: Product) => void;
  onAddToCart: (a: Product) => void;
}

const conditionColor: Record<string, string> = {
  Excellent: '#4CAF50',
  Good: '#8BC34A',
  Fair: '#FF9800',
  Restored: '#9C27B0',
};

const ArtifactCard: React.FC<Props> = ({ artifact, onView, onAddToCart }) => (
  <div className="artifact-card group cursor-pointer flex flex-col" onClick={() => onView(artifact)}>
    <div className="relative overflow-hidden aspect-[4/3] bg-[#F0EAE0]">
      <img
        src={artifact.image}
        alt={artifact.name.en}
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
      {artifact.isSample && (
        <span className="absolute top-3 left-3 badge-sample">Sample</span>
      )}
      <div className="absolute inset-0 bg-[#2C1810]/0 group-hover:bg-[#2C1810]/10 transition-all duration-500" />
    </div>
    <div className="p-5 flex flex-col flex-1">
      <p className="text-[10px] tracking-[0.25em] uppercase text-[#D4AF37] mb-1">
        {artifact.category.replace('-', ' ')}
      </p>
      <h3 className="font-serif text-lg text-[#2C1810] leading-snug mb-1 group-hover:text-[#8B4513] transition-colors">
        {artifact.name.en}
      </h3>
      <p className="text-xs text-[#2C1810]/50 mb-3">{artifact.origin} · {artifact.age}</p>
      {artifact.condition && (
        <p className="text-xs text-[#2C1810]/60 mb-4 flex items-center">
          <span className="condition-dot" style={{ backgroundColor: conditionColor[artifact.condition] }} />
          {artifact.condition}
        </p>
      )}
      <div className="mt-auto flex items-center justify-between">
        <span className="font-serif text-xl text-[#2C1810]">
          {artifact.price.toLocaleString()}{' '}
          <span className="text-sm font-sans text-[#2C1810]/50">ETB</span>
        </span>
        <button
          onClick={(e) => { e.stopPropagation(); onAddToCart(artifact); }}
          className="btn-primary text-xs px-5 py-2"
        >
          Add to Cart
        </button>
      </div>
    </div>
  </div>
);

export default ArtifactCard;
