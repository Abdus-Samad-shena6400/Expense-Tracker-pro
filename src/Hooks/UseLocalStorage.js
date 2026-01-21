import React, { use } from 'react'
import { useState, useEffect } from 'react';

export const UseLocalStorage = (key, initialData ) => {
    const [data, setData] =useState(initialData)



    useEffect(() => {
        const storedData = localStorage.getItem(key);

        if (storedData) {
            setData(JSON.parse(storedData))
        } else {
            localStorage.setItem(key, JSON.stringify(initialData))
        }
    }, [])

    const updateLocalStorage = (newData) => {
        if (typeof newData === 'function') {
            localStorage.setItem(key,JSON.stringify(newData(data)))
        }
        else{
            localStorage.setItem(key,JSON.stringify(newData))

    }

        
        setData(newData)
    }
    return (
    [data, updateLocalStorage]
    )
}
