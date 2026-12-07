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
                    onClick={increaseCount}
                >
                    + Increase
                </button>

                <button
                    className="btn-decrease"
                    onClick={decreaseCount}
                >
                    − Decrease
                </button>

                <button
                    className="btn-reset"
                    onClick={resetCount}
                >
                    Reset
                </button>
            </div>
        </div>
    );
    function increaseCount(){
        setCount(count+1);
    }
    function decreaseCount(){
        count>0 ? setCount(count-1) : resetCount();
    }
    function resetCount(){
        setCount(0);
    }
}