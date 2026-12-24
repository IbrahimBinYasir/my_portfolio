import React from "react";



export default function About(){
    return(
        <section id = "about">
            <div className = "container mx-auto flex px-10 py-20 md:flex-rpw flex-col items-center">
                <div className = "lg:flex-grow md:w lg:pr-24 md:pr-16 flex flex-col md:items-start mb-16 md:mb-0 items-center text-center">
                    <h1 className = "title-font sm:text-4xl text-3xl mb-4 mx-auto font-medium text white">
                        Medical Device &amp; Robotics R&amp;D Engineer
                        <br className = "hidden lg:inline-block" />
                    </h1>
                    <div className = "flex justify-around flex-col lg:flex-row">
                        <div className = "flex justify-around flex-wrap">

                    <img className = "object-contact object-left-top"
                         alt = "Ibrahim Bin Yasir"
                         src = "./Me.png"
                    >
                    </img>
                        <div className = "flex pt-2 py-2 shrink">
                        <a  href = "#contact"
                            className = "inline-flex text-white bg-green-500 border-0 py-2 px-6 focus:outline-none hover:bg-green-600 rounded text-lg"
                        >
                            Work with me
                        </a>
                        <a  href = "#projects"
                            className = "ml-4 inline-flex text-gray-400 bg-gray-800 border-0 py-2 px-6 focus:outline-none hover:bg-gray-700 hover:text-white rounded text-lg"
                        >
                            See My Past Work
                        </a>
                    </div>
                        </div>

                    <div className="container px-4 sm:px-10 py-10 mx-auto text-center sm:text-left leading-relaxed">
                        <p>I am Ibrahim Bin Yasir, a mechanical engineer with an M.S. in Robotics from KAIST. I turn feedback from surgeons and researchers into medical devices, from early CAD models and prototypes through verification and clinical support.</p>
                        <p className="mt-4">In my interactive lab, you can take apart a surgical probe, press a flexible optical sensor and see how I tested the prototypes.</p>
                        <a href="/lab/" className="inline-flex mt-6 py-3 px-6 rounded bg-gray-900 text-white font-medium hover:bg-green-800">
                            Explore the 3D Engineering Lab &rarr;
                        </a>
                    </div>
                    </div>


                </div>

            </div>
        </section>
    );
}