import React from 'react';
import { RiDeleteBin6Line } from "react-icons/ri";

const SelectedCard = ({selectedPlayers, handleRemove, player}) => {
    return (
        <div>
            <div className='flex flex-col gap-4'>
            {selectedPlayers.length === 0 ? 
            
            <div className='h-100 flex items-center justify-center flex-col gap-2 '>
                <h2 className='text-4xl font-bold'>No Players selected yet</h2>
                <p>Go to available ab to select players</p>

            </div>
            
            : selectedPlayers.map(player => (
                <div key={player.id} className="flex items-center justify-between border border-[#13131315] p-4 rounded-2xl">
                    <div className='flex items-center gap-4'>
                        <div className='w-16 h-16 bg-gray-200 rounded-xl overflow-hidden'>
                            <img src={player.image} alt={player.playerName} className="w-full h-full object-cover" />
                        </div>
                        <div>
                            <h2 className="font-bold">{player.playerName}</h2>
                            <p className="text-sm text-gray-500">{player.batStyle}</p>
                        </div>
                    </div>
                    <button onClick={() => handleRemove(player)} className='text-red-400 hover:text-red-600'>
                        <RiDeleteBin6Line />
                    </button>
                </div>
            ))}
        </div>
        </div>
    );
};

export default SelectedCard;