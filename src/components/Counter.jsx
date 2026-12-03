import './Counter.css';
import { useState } from "react";

export default function Counter() {
    const [count, setCount] = useState(0);

    return (
        <div className="counter-card">
            <p className="counter-label">INTERACTIVE COUNTER</p>

            <h2 className="counter-value">{count}</h2>

            <p className="counter-description">
                Increase or decrease your count
            </p>

            <div className="counter-buttons">
                <button
                    className="btn-increase"
                    onClick={() => setCount(count + 1)}
                >
                    + Increase
                </button>

                <button
                    className="btn-decrease"
                    onClick={() => count > 0 ? setCount(count - 1) : setCount(0)}
                >
                    − Decrease
                </button>

                <button
                    className="btn-reset"
                    onClick={() => setCount(0)}
                >
                    Reset
                </button>
            </div>
        </div>
    );
}