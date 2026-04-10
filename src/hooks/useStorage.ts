import { useState, useEffect } from "react";
import Store from "electron-store";

const store = new Store() as any;

export default function useStorage(key: string, defaultValue: boolean){
    const [value, setValue] = useState(() => {
        return store.get(key, defaultValue);
    });

    useEffect(() =>{
        store.set(key, value);
    }, [key, value]);

    return [value, setValue];
}