
import React from 'react';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'cyan' | 'purple' | 'magenta' | 'none';
  // Added onClick prop to support interactive cards
  onClick?: () => void;
}

const GlassCard: React.FC<GlassCardProps> = ({ children, className = '', variant = 'none', onClick }) => {
  const variantClasses = {
    cyan: 'neon-border-cyan',
    purple: 'neon-border-purple',
    magenta: 'neon-border-magenta',
    none: ''
  };

  return (
    <div 
      onClick={onClick}
      className={`glass-card rounded-2xl p-6 transition-all duration-300 hover:bg-white/5 ${variantClasses[variant]} ${className}`}
    >
      {children}
    </div>
  );
};

export default GlassCard;
