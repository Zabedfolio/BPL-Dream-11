import React, { useState } from 'react';
import { FaUser } from "react-icons/fa";
import { IoFlag } from "react-icons/io5";
import { toast } from 'react-toastify';

const Card = ({ player, setCoin, coin, setSelectedPlayers, selectedPlayers }) => {

    // console.log("setselectedp", setSelectedPlayers)
    // console.log("setset", selectedPlayers)

    const [isSelected, setIsSelected] = useState(false)

    const handleChoosePlayer = () => {
        let newCoin = coin - player.price;
        // console.log("newCoin:", newCoin);
        if (newCoin >= 0) {
            setCoin(coin - player.price);
            setIsSelected(true);
            toast(`${player.playerName} is selected`);
            setSelectedPlayers([...selectedPlayers, player])
        } else {
            toast("Not enough coin to purchase this player");
        }

        
    };

    return (
        <div className="card bg-base-100 border border-[#13131315] p-4 rounded-2xl">
            <figure>
                <img className='rounded-2xl'
                    src={player.image}
                    alt={player.playerName} />
            </figure>
            <div className="card-body">
                <h2 className="card-title"><FaUser /> {player.playerName}</h2>

                <div className='flex justify-between items-center'>
                    <div className='flex items-center gap-2'>
                        <IoFlag />
                        <p>{player.country}</p>
                    </div>


                    <button className='bg-[#1313130d] px-4 py-2 rounded-lg'>{player.playerType}</button>
                </div>

                <div className="divider"></div>

                <p className='font-bold'>Rating</p>
                <div className='flex justify-between items-center font-bold'>
                    <p className='w-1/2 text-left'>{player.batStyle}</p>
                    <p className='w-1/2 text-right'>{player.bowlingStyle}</p>
                </div>

                <div className='flex justify-between items-center '>
                    <p className='w-1/2 text-left font-bold'>Price: ${player.price}</p>
                    <button
                        onClick={handleChoosePlayer}
                        disabled={isSelected}
                        className="bg-[#E7FE29] hover:bg-[#ddf21c] px-4 py-2 rounded-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-[#E7FE29]"
                    >
                        {isSelected ? "Selected" : "Choose Player"}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Card;