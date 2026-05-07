import "./Button.css";

export default function Switch ({count, callBack}) {

    function handleClick () {
        callBack(i => !i);
    }

    return (
        <button className="CounterNum" onClick={handleClick}>
            {count ? 'ON' : 'OFF'}
        </button>
    );
};