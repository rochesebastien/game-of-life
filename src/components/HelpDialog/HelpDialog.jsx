import React, { useRef } from 'react';
import { CircleHelp, X } from 'lucide-react';
import ControlsList from '../ControlsList/ControlsList';
import './HelpDialog.css';

function HelpDialog() {
    const dialogRef = useRef(null);
    const close = () => dialogRef.current.close();

    return (
        <>
            <button
                type="button"
                aria-label="Help"
                data-tooltip="Help"
                onClick={() => dialogRef.current.showModal()}
            >
                <CircleHelp size={18} />
            </button>

            {/* The content fills the dialog, so a click on the dialog itself is on the backdrop. */}
            <dialog
                ref={dialogRef}
                className="help_dialog"
                aria-labelledby="help_title"
                onClick={(event) => event.target === event.currentTarget && close()}
            >
                <div className="help_content">
                    <header className="help_header">
                        <h2 id="help_title">Controls</h2>
                        <button type="button" aria-label="Close" onClick={close}>
                            <X size={18} />
                        </button>
                    </header>

                    <ControlsList />
                </div>
            </dialog>
        </>
    );
}

export default HelpDialog;
