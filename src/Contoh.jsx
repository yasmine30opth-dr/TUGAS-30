import React, {useState, useEffect} from "react";

function Contoh() {
    const [message, setMessage] = useState('Mount');

    useEffect(() => {
        document.title = message;
    }, [message]);

    const handleClick = () => {
        setMessage('Updated');
    };

    return (
        <div>
            <p>Message:{message}</p>
            <button onClick={handleClick}>Click</button>
        </div>
    );
}

export default Contoh;