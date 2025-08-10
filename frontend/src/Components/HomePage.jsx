import React, { useState } from 'react'
import { FaRocket } from "react-icons/fa";
import { useNavigate } from 'react-router-dom';

const HomePage = () => {
    const [value, setValue] = useState('');
    const navigate = useNavigate();

    const handleJoinRoom = () => {
        if (value.trim() === '') {
            navigate('/'); // Redirect to home if input is empty
        } else {
            navigate(`/room/${value}`); // Navigate to the room with the entered code
        }
    }
    // This function can be used to handle the creation of a new meeting
    const handleKeyPress = (event) => {
        if (event.key === 'Enter') {
            handleJoinRoom();
        }
    }
    return (
        <div>
            <div className="fixed inset-0 w-screen h-screen -z-10 overflow-hidden">
                {/* Float 1 */}
                <div
                    className="absolute rounded-full opacity-30 bg-[#6ec1e4]"
                    style={{
                        width: '120px',
                        height: '120px',
                        left: '10vw',
                        top: '20vh',
                        animation: 'float 12s ease-in-out infinite alternate',
                        animationDelay: '0s',
                    }}
                ></div>
                {/* Float 2 */}
                <div
                    className="absolute rounded-full opacity-30 bg-[#fbc2eb]"
                    style={{
                        width: '80px',
                        height: '80px',
                        left: '70vw',
                        top: '60vh',
                        animation: 'float 12s ease-in-out infinite alternate',
                        animationDelay: '3s',
                    }}
                ></div>
                {/* Float 3 */}
                <div
                    className="absolute rounded-full opacity-30 bg-[#fdcbf1]"
                    style={{
                        width: '100px',
                        height: '100px',
                        left: '50vw',
                        top: '10vh',
                        animation: 'float 12s ease-in-out infinite alternate',
                        animationDelay: '6s',
                    }}
                ></div>
                </div>
                <div>
                    <div className="flex flex-col items-center justify-center min-h-screen">
                        <div className="bg-white bg-opacity-80 rounded-xl shadow-lg p-8 max-w-md w-full">
                            <h1 className="text-3xl font-bold text-center mb-4 text-gray-800">Welcome to ZoomVideo</h1>
                            <p className="text-center text-gray-600 mb-6">
                                Join or create a video meeting instantly. Simple, fast, and secure.
                            </p>
                            <div className="flex flex-col gap-4">
                                <button className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 rounded transition">
                                    Create Meeting
                                </button>
                                <input
                                    value={value}
                                    onChange={(e) => setValue(e.target.value)}
                                    onKeyPress={handleKeyPress}
                                    type="text"
                                    placeholder="Enter Meeting Code"
                                    className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                                />
                                <button onClick={handleJoinRoom} disabled={!value.trim()} className="bg-green-500 hover:bg-green-600 text-white font-semibold py-2 rounded transition flex items-center justify-center gap-2">
                                    <FaRocket /> Join Meeting
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            <style>
                {`
                    @keyframes float {
                        0% { transform: translateY(0) scale(1);}
                        100% { transform: translateY(-40px) scale(1.1);}
                    }
                `}
            </style>
        </div>
    )
}

export default HomePage
