import React from "react";
import { useParams } from "react-router-dom";

const GAMES_CONFIG: Record<string, string> = {
    estimulacion: "https://proyecto-vinculacion.vercel.app/",
    palabras: "https://sistemajuegodepalabras.vercel.app/",
};

const GamePlayer: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const gameUrl = id ? GAMES_CONFIG[id] : undefined;

    if (!gameUrl) {
        return (
            <div className="flex flex-col items-center justify-center h-full min-h-[500px] text-gray-500">
                <h2 className="text-2xl font-bold">Juego no encontrado</h2>
                <p>Lo sentimos, el juego que buscas no existe o no está disponible.</p>
            </div>
        );
    }

    return (
        <div className="w-full h-[calc(100vh-100px)] bg-white rounded-xl shadow-sm overflow-hidden">
            <iframe
                src={gameUrl}
                title={`Juego ${id}`}
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
            />
        </div>
    );
};

export default GamePlayer;
