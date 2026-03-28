import React from 'react';
import Card from '../ui/Card';

const AvailablePlayers = ({ players, setCoin, coin, selectedPlayers, setSelectedPlayers }) => {
    // console.log(players)
    return (
        <div>
            <div className='grid md:grid-cols-2 lg:grid-cols-4 gap-5'>
                {
                    players.map(player => {
                        return (
                            <Card key={player.playerName} player={player} setCoin={setCoin} coin={coin} selectedPlayers={selectedPlayers} setSelectedPlayers={setSelectedPlayers}></Card>
                        )


                    })
                }
            </div>




        </div>
    );
};

export default AvailablePlayers;