import React from 'react';
import Card from '../Card';

const AvailablePlayers = ({ players, setCoin, coin }) => {
    console.log(players)
    return (
        <div>
            <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-5'>
                {
                    players.map(player => {
                        return (
                            <Card player={player} setCoin={setCoin} coin={coin}></Card>
                        )


                    })
                }
            </div>




        </div>
    );
};

export default AvailablePlayers;