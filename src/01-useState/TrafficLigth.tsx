import { useState } from "react";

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


type TrafficLigthColor = keyof typeof colors

export const TrafficLigth = () => {
    const [ligth, setligth] = useState<TrafficLigthColor>("red");

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-gray-900 to-slate-800 flex items-center justify-center p-4">
        <div className="flex flex-col items-center space-y-8">
            <div className={`w-32 h-32 ${ligth === "red" ? colors["red"] : "bg-gray-500"} rounded-full`}></div>
            <div className={`w-32 h-32 ${ligth === "yellow" ? colors["yellow"] : "bg-gray-500"} rounded-full`}></div>
            <div className={`w-32 h-32 ${ligth === "green" ? colors["green"] : "bg-gray-500"} rounded-full`}></div>

            {/* Botón para cambiar el estado de la luz */}
            <div className="flex gap-2">
            <button onClick={() => setligth("red")} className="bg-red-500 text-white px-4 py-2 rounded-md cursor-pointer">
                Rojo
            </button>
            <button onClick={() => setligth("yellow")}  className="bg-yellow-500 text-white px-4 py-2 rounded-md cursor-pointer">
                Amarillo
            </button>
            <button onClick={() => setligth("green")} className="bg-green-500 text-white px-4 py-2 rounded-md cursor-pointer">
                Verde
            </button>
            </div>
        </div>
        </div>
    );
}
