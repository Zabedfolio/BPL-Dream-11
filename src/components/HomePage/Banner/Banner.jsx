import React from 'react';
import banImg from "../../../assets/banner-main.png";
import bgImg from "../../../assets/bg-shadow.png";

const Banner = () => {
    return (
        <div
            className="container m-auto relative min-h-55 rounded-2xl overflow-hidden flex items-center justify-center bg-black mt-15"
            style={{ backgroundImage: `url(${bgImg})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
        >
            {/* Content */}
            <div className="relative z-10 flex flex-col items-center text-center gap-2 py-16 px-16">
                {/* Cricket logo/image */}
                <img src={banImg} alt="Cricket" className="w-50 h-50 object-contain drop-shadow-xl" />

                <h1 className="font-bold text-white text-3xl md:text-4xl">
                    Assemble Your Ultimate Dream 11 Cricket Team
                </h1>
                <p className="text-white/50 tracking-wide text-2xl">
                    Beyond Boundaries Beyond Limits
                </p>

                <button className="mt-3 px-7 py-2 bg-[#E7FE29] border-2 border-[#b8c830] text-[#1a1a00] font-bold text-sm rounded-lg hover:bg-[#f0ff50] hover:shadow-[0_0_24px_rgba(200,230,30,0.5)] transition-all duration-200 active:scale-95">
                    Claim Free Credit
                </button>
            </div>
        </div>

    );
};

export default Banner;