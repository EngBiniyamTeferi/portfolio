import User from "../../asset/images/user profile.png"
import Lottie from "lottie-react";
import animationData from "../developer.json";
import Navbar from "../navigation/navBar";

function Hero() {

    return (
        <div className="min-h-screen flex flex-col md:flex-row items-center justify-between bg-gray-900 text-white px-6 md:px-16">

            <div>
                <img src={User} alt="" />
            </div>
            <div className="flex-1 text-center md:text-left">
                <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-4">
                    Hi, I’m <span className={`text-indigo-500 ${Navbar.dark ? 'text-danger' : 'text-success'}`}>Biniyam Teferi</span>
                    {Navbar.dark}</h1>
                <p className="text-lg md:text-xl text-gray-300 mb-6">
                    Software Engineer | Web Developer | Logo Designer
                </p>

                <div className="space-x-4">
                    <button className="px-6 py-3 bg-indigo-600 rounded-lg font-medium hover:bg-indigo-700 transition-all duration-300">
                        View My Work
                    </button>
                    <button className="px-6 py-3 border border-indigo-500 rounded-lg font-medium hover:bg-indigo-600 hover:text-white transition-all duration-300">
                        Contact Me
                    </button>
                    <button class="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
                        Click Me
                    </button>
                </div>
            </div>

            {/* Right Section (Lottie Animation) */}
            <div className="flex-1 flex justify-center mt-10 md:mt-0">
                <Lottie
                    animationData={animationData}
                    loop={true}


                    className="w-[400px] h-[400px]"
                />
            </div>
        </div>
    );
}

export default Hero;
