import { useEffect, useRef } from 'react';
import { ZegoUIKitPrebuilt } from '@zegocloud/zego-uikit-prebuilt';
import { useParams } from 'react-router-dom';


const Room = () => {
    const { roomId } = useParams();
    const meetingRef = useRef(null);

    useEffect(() => {
        const appID = 1915751355;
        const serverSecret = "ebe30789109082d57adbe5d3818770d1";
        const kitToken = ZegoUIKitPrebuilt.generateKitTokenForTest(
            appID,
            serverSecret,
            roomId,
            Date.now().toString(),
            "UserName"
        );
        const zc = ZegoUIKitPrebuilt.create(kitToken);
        zc.joinRoom({
            container: meetingRef.current,
            sharedLinks: [
                {
                    name: 'Copy Link',
                    url: `http://localhost:5173/room/${roomId}`,
                },
            ],
            scenario: {
                mode: ZegoUIKitPrebuilt.OneONOneCall,
            },
            showScreenSharingButton: true,
            showCameraButton: true,
        });
        // Cleanup on unmount
        return () => {
            if (zc) zc.destroy();
        };
    }, [roomId]);

    return (
        <div>
            <div ref={meetingRef} style={{ width: '100vw', height: '100vh' }}></div>
            <h1 className="text-center text-2xl font-bold mt-4">Welcome to Room: {roomId}</h1>
            <p className="text-center text-gray-600">Enjoy your meeting!</p>
            <style>
                {`
                    @keyframes float {
                        0% { transform: translateY(0); }
                        100% { transform: translateY(-20px); }
                    }
                `}
            </style>
            <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
                {/* Float 1 */}
                <div
                    className="absolute rounded-full opacity-30 bg-[#ff9aa2]"
                    style={{
                        width: '60px',
                        height: '60px',
                        left: '20vw',
                        top: '20vh',
                        animation: 'float 12s ease-in-out infinite alternate',
                        animationDelay: '0s',
                    }}
                ></div>
                {/* Float 2 */}
                <div
                    className="absolute rounded-full opacity-30 bg-[#ffb7b2]"
                    style={{
                        width: '80px',
                        height: '80px',
                        left: '40vw',
                        top: '40vh',
                        animation: 'float 12s ease-in-out infinite alternate',
                        animationDelay: '1.5s',
                    }}
                ></div>
                {/* Float 3 */}
                <div
                    className="absolute rounded-full opacity-30 bg-[#ff677d]"
                    style={{
                        width: '100px',
                        height: '100px',
                        left: '60vw',
                        top: '10vh',
                        animation: 'float 12s ease-in-out infinite alternate',
                        animationDelay: '3s',
                    }}
                ></div>
                {/* Float 4 */}
                <div
                    className="absolute rounded-full opacity-30 bg-[#d4a5a5]"
                    style={{
                        width: '120px',
                        height: '120px',
                        left: '80vw',
                        top: '60vh',
                        animation: 'float 12s ease-in-out infinite alternate',
                        animationDelay: '4.5s',
                    }}
                ></div>
            </div>
        </div>
    );
};

export default Room;