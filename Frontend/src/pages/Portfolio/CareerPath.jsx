import React from 'react'
import Group from '../../assets/icons/Group.jpg'
import group from '../../assets/icons/group.png'

function CareerPath() {
    return (
        <>
            <section className=" layout relative overflow-hidden">

                {/* Desktop + Tablet (md & up) */}
                <article className="hidden md:flex  justify-center gap-15 items-center  ">

                    {/* Left Text Card */}
                    <section
                        className="
                            relative 
                            w-[28rem] md:w-[32rem] lg:w-[40.3rem] 
                            h-[22rem] md:h-[24rem] lg:h-[28rem]
                            rounded-3xl bg-[#FFF5CC] 
                            overflow-hidden flex flex-col items-center text-center 
                            px-4 md:px-5 lg:px-6
                        "
                    >
                        {/* Background Image */}
                        <figure>
                            <img
                                src={group}
                                alt=""
                                className="absolute w-[39.75rem] top-0 left-0 right-0 object-cover"
                            />
                        </figure>

                        {/* Text */}
                        <header>
                            <p
                                className="
                                    relative text-[#333333] 
                                    text-[1.2rem] md:text-[1.5rem] lg:text-[1.8rem]
                                    font-[Jost]
                                    mt-[3rem] md:mt-[4rem] lg:mt-[8rem]
                                    leading-snug
                                "
                            >
                                Every Skill Mastered, Every Step Taken,
                                <br />
                                Is A Step Closer To Your Career Goals.
                                <br />
                                Our Tools Make Each Step Count.
                            </p>
                        </header>

                        {/* Button */}
                        <button
                            className="
                                relative z-10 mt-10 md:mt-14 lg:mt-16
                                w-[12rem] md:w-[14rem] lg:w-[15rem]
                                h-[3rem] md:h-[3.5rem] lg:h-[3.8rem]
                                bg-[#0056D2] text-white rounded-[0.475rem]
                                text-[1rem] md:text-[1.15rem] lg:text-[1.25rem]
                                font-[Jost]
                            "
                        >
                            See Your Career Path
                        </button>
                    </section>

                    {/* Right Image */}
                    <figure>
                        <img
                            src={Group}
                            alt=""
                            className='rounded-2xl 
                                       w-[22rem] md:w-[28rem] lg:w-[40rem] 
                                       h-auto object-contain'
                        />
                    </figure>
                </article>

                {/* MOBILE ONLY */}
                <article className="md:hidden flex flex-col items-center justify-center w-full space-y-6 px-5 mt-10">

                    {/* Card */}
                    <section className="relative w-full max-w-[26rem] bg-[#FFF5CC] rounded-3xl 
                        flex flex-col items-center text-center py-8 px-4 overflow-hidden">

                        <figure>
                            <img
                                src={group}
                                alt=""
                                className="absolute top-0 left-0 w-full h-full object-cover opacity-30"
                            />
                        </figure>

                        <header>
                            <p className="relative text-[#333333] text-[1.125rem] font-[Jost] leading-snug">
                                Every Skill Mastered, Every Step Taken,
                                <br />
                                Is A Step Closer To Your Career Goals.
                                <br />
                                Our Tools Make Each Step Count.
                            </p>
                        </header>

                        <button className="relative z-10 mt-6 w-[16rem] h-[3rem] bg-[#0056D2] 
                            text-white rounded-[0.875rem] text-[1rem] font-[Jost]">
                            See Your Career Path
                        </button>
                    </section>

                    {/* Bottom Image */}
                    <figure>
                        <img
                            src={Group}
                            alt=""
                            className="w-full max-w-[22rem] rounded-2xl"
                        />
                    </figure>
                </article>

            </section>
        </>
    )
}

export default CareerPath
