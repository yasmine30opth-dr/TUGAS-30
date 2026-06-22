import React, {useMemo} from "react";

const Jumlahkan = (props) => {
    const sum = useMemo(() => {
        if (props.arr) {
            return props.arr.reduce((total, num) =>
            total + num, 0);
        }
        return 0;
    }, [props.arr]);

    return (
        <div>
            <p>Jumlahkan:{sum}</p>
        </div>
    );
};

export default Jumlahkan;