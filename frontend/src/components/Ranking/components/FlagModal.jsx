import React from "react";

export function FlagModal({
  activeModal,
  machine,
  formData,
  message,
  submitting,
  onClose,
  onInputChange,
  onSubmit,
}) {
  if (!machine) return null;

  const disabled = message.type === "success" || submitting;

  return (
    <div
      className="ranking-modal-overlay"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div className="ranking-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>
            🏆 Ocupar puesto #{activeModal.position} en{" "}
            {machine.name ?? "Máquina"}
          </h3>
          <button
            className="modal-close-btn"
            onClick={onClose}
            aria-label="Cerrar"
          >
            &times;
          </button>
        </div>

        <div className="modal-content">
          {message.text && (
            <div className={`modal-message ${message.type}`}>
              {message.type === "success" ? "✅" : "❌"} {message.text}
            </div>
          )}

          <div className="form-group">
            <label>Tu @usuario:</label>
            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={onInputChange}
              placeholder="ej: @hacker123"
              className="form-input"
              disabled={disabled}
            />
          </div>

          <div className="form-group">
            <label>Flag encontrada:</label>
            <input
              type="text"
              name="flag"
              value={formData.flag}
              onChange={onInputChange}
              placeholder="HTB{...}"
              className="form-input"
              disabled={disabled}
            />
          </div>

          <div className="modal-instructions">
            <p>
              <strong>Instrucciones:</strong>
            </p>
            <ul>
              <li>
                La flag tiene el formato: <code>HTB{"{...}"}</code>
              </li>
              <li>
                Asegúrate de incluir las llaves {"{"} {"}"}
              </li>
              <li>¡Cuidado con mayúsculas/minúsculas!</li>
            </ul>
          </div>
        </div>

        <div className="modal-actions">
          {message.type !== "success" ? (
            <>
              <button
                type="button"
                className="submit-btn"
                onClick={onSubmit}
                disabled={submitting}
              >
                🚀 Enviar Flag
              </button>
              <button
                type="button"
                className="cancel-btn"
                onClick={onClose}
                disabled={submitting}
              >
                Cancelar
              </button>
            </>
          ) : (
            <button type="button" className="success-btn" onClick={onClose}>
              ✅ ¡Listo!
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
