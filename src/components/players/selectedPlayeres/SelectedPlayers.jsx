import React from 'react';

import { toast } from 'react-toastify';
import SelectedCard from '../../ui/SelectedCard';

const SelectedPlayers = ({selectedPlayers, setSelectedPlayers, setCoin , coin, player}) => {

    const handleRemove =(player)=>{
        const filteredPlayers = selectedPlayers.filter(selectedPlayer => selectedPlayer.playerName != player.playerName)
        setSelectedPlayers(filteredPlayers);
        setCoin(coin + player.price);
        toast(`${player.playerName} is removed`);
    }
    return (
        <SelectedCard selectedPlayers={selectedPlayers} handleRemove={handleRemove} player={player}></SelectedCard>
    );
};

export default SelectedPlayers;