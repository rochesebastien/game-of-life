import { useEffect, useState } from 'react';

const ACTIVITY_EVENTS = ['pointermove', 'pointerdown', 'wheel', 'keydown'];

/** True once the player has not touched the mouse, screen or keyboard for `delay` ms. */
function useIdle(delay) {
    const [idle, setIdle] = useState(false);

    useEffect(() => {
        let timer;
        let lastX;
        let lastY;

        const arm = () => {
            clearTimeout(timer);
            timer = setTimeout(() => {
                // Someone reading the help popup is not away.
                if (document.querySelector('dialog[open]')) arm();
                else setIdle(true);
            }, delay);
        };

        const handleActivity = (event) => {
            if (event.type === 'pointermove') {
                // Browsers may send a move without any motion when the element
                // under the cursor changes, which hiding the interface does.
                if (event.screenX === lastX && event.screenY === lastY) return;
                lastX = event.screenX;
                lastY = event.screenY;
            }
            setIdle(false);
            arm();
        };

        arm();
        ACTIVITY_EVENTS.forEach((type) => window.addEventListener(type, handleActivity, { passive: true }));
        return () => {
            clearTimeout(timer);
            ACTIVITY_EVENTS.forEach((type) => window.removeEventListener(type, handleActivity));
        };
    }, [delay]);

    return idle;
}

export default useIdle;
