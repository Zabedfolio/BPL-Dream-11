import React, { use, useState } from 'react';

import AvailablePlayers from './AvailablePlayers';
import SelectedPlayers from './selectedPlayeres/SelectedPlayers';

const Players = ({playersPromise, setCoin,coin}) => {
    // console.log(playersPromise)
    const players = use(playersPromise)

    const [selectedType, setselectedType]=useState("available")
    // console.log(selectedType)

    const [selectedPlayers, setSelectedPlayers] = useState([]);

    return (
        <div className='container mx-auto my-22'>
            <div className='flex justify-between items-center mb-8'>
                { selectedType === "available" ? (<h2 className='font-bold text-3xl'>Available Players</h2>) : (<h2 className='font-bold text-3xl'>Selected Player ({selectedPlayers.length}/{players.length})</h2>)}
                <div>
                    <button onClick={()=>setselectedType("available")} className={`${selectedType === "available" ? "bg-[#E7FE29] font-semibold" : "bg-[#1313130d]"} px-4 py-2 rounded-l-lg `}>Available</button>
                    <button onClick={()=>setselectedType("selected")} className={`${selectedType === "selected" ? "bg-[#E7FE29] font-semibold" : "bg-[#1313130d]"} px-4 py-2 rounded-r-lg `}>Selected({selectedPlayers.length})</button>
                </div>
            </div>

            { selectedType === "available" ? (<AvailablePlayers players={players} setCoin={setCoin} coin={coin} selectedPlayers={selectedPlayers} setSelectedPlayers={setSelectedPlayers}></AvailablePlayers>) : (<SelectedPlayers selectedPlayers={selectedPlayers} setSelectedPlayers={setSelectedPlayers} setCoin={setCoin} coin={coin}></SelectedPlayers>)}
        </div>
    );
};

export default Players;