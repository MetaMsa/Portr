import { useState, useEffect } from "react";

export default function useStorage(key: string, defaultValue: boolean) {
    const [value, setValue] = useState(defaultValue);

    useEffect(() => {
        window.electronAPI.getStore(key, defaultValue).then((val: boolean) => {
            setValue(val);
        });
    }, []);

    useEffect(() => {
        window.electronAPI.setStore(key, value);
    }, [key, value]);

    return [value, setValue] as const;
}