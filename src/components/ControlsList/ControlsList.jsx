import React from 'react';
import './ControlsList.css';

const SECTIONS = [
    {
        title: 'Mouse',
        controls: [
            ['Left click', 'Paint cells'],
            ['Right click', 'Erase cells'],
            ['Middle click + drag', 'Move around'],
            ['Wheel', 'Zoom in / out'],
            ['Ctrl + wheel', 'Brush size'],
        ],
    },
    {
        title: 'Keyboard',
        controls: [
            ['Space', 'Play / pause'],
            ['Arrows', 'Move around'],
            ['+ / -', 'Zoom in / out'],
            ['0', 'Back to the origin'],
        ],
    },
    {
        title: 'Touch',
        controls: [
            ['One finger', 'Paint, or erase from a living cell'],
            ['Two fingers', 'Move around and zoom'],
        ],
    },
];

/** Every control of the game, shared by the help popup and the info page. */
function ControlsList() {
    return (
        <div className="controls_list">
            {SECTIONS.map(({ title, controls }) => (
                <section key={title}>
                    <h3>{title}</h3>
                    <dl>
                        {controls.map(([input, action]) => (
                            <div key={input}>
                                <dt>{input}</dt>
                                <dd>{action}</dd>
                            </div>
                        ))}
                    </dl>
                </section>
            ))}
        </div>
    );
}

export default ControlsList;
