import React from 'react';
import dollarImg from "../../assets/Currency.png"
import logoImg from "../../assets/logo.png"

const Navbar = ({coin}) => {
    return (
        <div className='navbar bg-base-100 shadow-sm'>
            <div className="container mx-auto flex items-center">
                <div className="flex-1">
                    <a className="">
                        <img src={logoImg} alt="" />
                    </a>
                </div>
                <div className="flex gap-8">
                    <div className='flex list-none items-center gap-8 text-[#13131390]'>
                        <li>Home</li>
                        <li>Fixture</li>
                        <li>Teams</li>
                        <li>Schedules</li>
                    </div>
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