import "./Disclosure.css";
import { useId, useState } from "react";

export const Disclosure = ({ title, children, className = "", triggerClassName = "", panelClassName = "" }) => {
    const [open, setOpen] = useState(false);
    const panelId = useId();

    return (
        <div className={`disclosure ${className}`} data-open={open}>
            <button
                type="button"
                className={`disclosure-trigger ${triggerClassName}`}
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => setOpen(current => !current)}
            >
                <span>{title}</span>
                <span className="disclosure-icon" aria-hidden="true" />
            </button>
            <div id={panelId} className="disclosure-panel" inert={!open} aria-hidden={!open}>
                <div className="disclosure-clip">
                    <div className={panelClassName}>{children}</div>
                </div>
            </div>
        </div>
    );
};
