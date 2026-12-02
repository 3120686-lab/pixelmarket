import { useId, useRef } from 'react';

export default function AccessibleDialog({ label, title, description, children, onConfirm }) {
  const titleId = useId();
  const descriptionId = useId();
  const dialog = useRef(null);
  const trigger = useRef(null);
  const close = () => dialog.current.close();

  function keepFocus(event) {
    if (event.key !== 'Tab') return;
    const buttons = [...event.currentTarget.querySelectorAll('button:not(:disabled), a[href]')];
    const [first] = buttons;
    const last = buttons.at(-1);
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  return <>
    <button ref={trigger} type="button" className="btn btn-outline-primary btn-sm"
      aria-haspopup="dialog" onClick={() => {
        dialog.current.showModal();
        dialog.current.querySelector('button').focus();
      }}>{label}</button>
    <dialog ref={dialog} role={onConfirm ? 'alertdialog' : 'dialog'}
      aria-modal="true" aria-labelledby={titleId} aria-describedby={descriptionId}
      onKeyDown={keepFocus} onClose={() => {
        (trigger.current?.isConnected ? trigger.current : document.getElementById('cart-title'))?.focus();
      }}>
      <h2 id={titleId}>{title}</h2>
      <p id={descriptionId}>{description}</p>
      {children}
      <div className="d-flex flex-wrap gap-3">
        <button type="button" className="btn btn-outline-primary" onClick={close}>
          {onConfirm ? 'Cancel' : 'Close preview'}
        </button>
        {onConfirm && <button type="button" className="btn btn-primary" onClick={() => {
          close();
          onConfirm();
          document.getElementById('cart-title')?.focus();
        }}>Confirm clear cart</button>}
      </div>
    </dialog>
  </>;
}
