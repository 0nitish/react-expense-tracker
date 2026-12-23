import { useEffect, useState } from "react";

export function Counter() {
    const [count, setCount] = useState<number>(1);

    console.log("1. render", count);         // render phase

    useEffect(() => {
        const fun = async () => {
            setCount(c => c * 2);
            console.log("3. effect", count);
        };
        fun();
        return () => console.log("2. cleanup", count);
    }, [count]);

    return <button onClick={() => setCount(c => c + 1)}>{count}</button>;
}