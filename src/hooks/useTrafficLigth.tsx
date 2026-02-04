import { useEffect, useState } from "react";

interface Colors {
    red: string,
    yellow: string,
    green: string,
    blue: string
}

const colors: Colors= {
    red: "bg-red-500 animate-pulse",
    green: "bg-green-500 animate-pulse",
    yellow: "bg-yellow-500 animate-pulse",
    blue: "bg-blue-500 animate-pulse"
}


export type TrafficLigthColor = keyof typeof colors

export const useTrafficLigth = () => {
    const [ligth, setligth] = useState<TrafficLigthColor>("red");
    const [countdown, setCountdown] = useState(5);

    useEffect(() => {
        if( countdown === 0) return

        const intervalId = setInterval(() => {
            setCountdown(prev => prev - 1);
        }, 1000)

        return () => {
            clearInterval(intervalId);
        }

    }, [countdown]);

    useEffect(() => {
        if (countdown > 0) return;
        setCountdown(5)
        ligth === "red" ? setligth("green") :
        ligth === "green" ? setligth("yellow") :
        ligth === "yellow" ? setligth("red") : null
        
    }, [countdown])

    return {
        //Properties
        countdown,

        //cmputed
        percenteng:  `${(countdown / 5) * 100}%`,
        greenLigth: ligth === "green" ? colors.green : "bg-gray-500",
        redLigth: ligth === "red" ? colors.red : "bg-gray-500",
        yellowLigth: ligth === "yellow" ? colors.yellow : "bg-gray-500"
    }
}
