import React from 'react';
import dollarImg from "../../assets/Currency.png"

const Navbar = ({coin}) => {
    return (
        <div className='navbar bg-base-100 shadow-sm'>
            <div className="container mx-auto flex items-center">
                <div className="flex-1">
                    <a className="btn btn-ghost text-xl">daisyUI</a>
                </div>
                <div className="flex-none">
                    <button className=" btn btn-default flex justify-between items-center gap-2 font-bold rounded-xl">
                        {coin} Coins
                        <img src={dollarImg} alt="" />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Navbar;