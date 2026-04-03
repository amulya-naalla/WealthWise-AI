"use client";

import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { createPortal } from 'react-dom';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

export const Modal = ({ isOpen, onClose, title, children }: ModalProps) => {
  const overlayRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen || !mounted) return null;

  return createPortal(
    <AnimatePresence mode="wait">
      <div 
        className="modal-overlay" 
        ref={overlayRef}
        onClick={(e) => {
          if (e.target === overlayRef.current) onClose();
        }}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          backgroundColor: 'rgba(5, 8, 15, 0.85)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          zIndex: 999999,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '24px',
          boxSizing: 'border-box'
        }}
      >
        <motion.div 
          initial={{ opacity: 0, scale: 0.9, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 30 }}
          transition={{ type: 'spring', damping: 25, stiffness: 400 }}
          className="modal-content" 
          onClick={(e) => e.stopPropagation()}
          style={{
            backgroundColor: 'var(--surface)',
            borderRadius: '28px',
            width: '100%',
            maxWidth: '540px',
            maxHeight: 'min(90vh, 800px)',
            display: 'flex',
            flexDirection: 'column',
            boxShadow: '0 40px 100px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,1)',
            border: '1px solid var(--ink-10)',
            overflow: 'hidden',
            position: 'relative'
          }}
        >
          {/* Header */}
          <div className="modal-header" style={{
            padding: '24px 28px',
            borderBottom: '1px solid var(--ink-10)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            background: 'linear-gradient(to bottom, var(--surface), var(--surface-2))'
          }}>
            <h2 style={{ 
              fontSize: '20px', 
              fontWeight: 800, 
              color: 'var(--ink)',
              margin: 0,
              letterSpacing: '-0.03em'
            }}>{title}</h2>
            <button 
              onClick={onClose}
              style={{
                background: 'var(--surface-3)',
                border: '1px solid var(--ink-10)',
                borderRadius: '14px',
                width: '36px',
                height: '36px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                color: 'var(--ink-40)',
                transition: 'all 0.2s',
                fontSize: '16px'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'var(--coral-light)';
                e.currentTarget.style.color = 'var(--coral-dark)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'var(--surface-3)';
                e.currentTarget.style.color = 'var(--ink-40)';
              }}
            >
              ✕
            </button>
          </div>

          {/* Body */}
          <div className="modal-body" style={{
            padding: '28px',
            overflowY: 'auto',
            flex: 1,
            overscrollBehavior: 'contain'
          }}>
            {children}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>,
    document.body
  );
};
