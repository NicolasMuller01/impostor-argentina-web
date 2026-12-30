import { useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { FaHeart, FaTimes } from 'react-icons/fa';
import { MERCADO_PAGO_ALIAS } from '../../data/support';
import { copyText } from '../../utils/copyText';

const COPIED_MESSAGE_MS = 2000;

const STATUS_MESSAGES = {
  idle: '',
  copied: '¡Copiado!',
  failed: 'No se pudo copiar, seleccioná el alias',
};

export function SupportButton() {
  const [isOpen, setIsOpen] = useState(false);
  const [copyStatus, setCopyStatus] = useState('idle');
  const containerRef = useRef(null);
  const toggleRef = useRef(null);
  const panelId = useId();
  const titleId = useId();

  const close = () => {
    setIsOpen(false);
    setCopyStatus('idle');
  };

  useEffect(() => {
    if (!isOpen) return undefined;

    const handlePointerDown = (event) => {
      if (containerRef.current?.contains(event.target)) return;
      setIsOpen(false);
      setCopyStatus('idle');
    };
    const handleKeyDown = (event) => {
      if (event.key !== 'Escape') return;
      setIsOpen(false);
      setCopyStatus('idle');
      toggleRef.current?.focus();
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  useEffect(() => {
    if (copyStatus !== 'copied') return undefined;
    const timer = setTimeout(() => setCopyStatus('idle'), COPIED_MESSAGE_MS);
    return () => clearTimeout(timer);
  }, [copyStatus]);

  const handleCopy = async () => {
    setCopyStatus('idle');
    const copied = await copyText(MERCADO_PAGO_ALIAS);
    setCopyStatus(copied ? 'copied' : 'failed');
  };

  if (!MERCADO_PAGO_ALIAS && !import.meta.env.DEV) return null;

  // Portal: .phone-viewport usa backdrop-filter, que rompe position: fixed en sus descendientes.
  return createPortal(
    <div className="support-float" ref={containerRef}>
      <button
        ref={toggleRef}
        type="button"
        className="support-toggle"
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={() => (isOpen ? close() : setIsOpen(true))}
      >
        <FaHeart aria-hidden="true" />
        Apoyá el proyecto
      </button>
      <div id={panelId} className="support-panel" role="group" aria-labelledby={titleId} hidden={!isOpen}>
        <div className="support-panel-header">
          <p id={titleId} className="support-title">Alias de Mercado Pago</p>
          <button type="button" className="support-close" aria-label="Cerrar" onClick={() => { close(); toggleRef.current?.focus(); }}>
            <FaTimes aria-hidden="true" />
          </button>
        </div>
        <p className="support-alias">{MERCADO_PAGO_ALIAS || 'Alias sin configurar'}</p>
        <button type="button" className="support-copy" disabled={!MERCADO_PAGO_ALIAS} onClick={handleCopy}>
          Copiar alias
        </button>
        <p className="support-status" aria-live="polite">{STATUS_MESSAGES[copyStatus]}</p>
      </div>
    </div>,
    document.body,
  );
}
