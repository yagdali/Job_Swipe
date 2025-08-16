import React from 'react';
import { jwtDecode } from 'jwt-decode';

const jobPhrases = [
    "Looking for your next opportunity?",
    "Ready for a career change?",
    "Job hunting made easy!",
    "Find your dream job today!",
    "Swipe your way to employment!"
];

const randomPhrase = jobPhrases[Math.floor(Math.random() * jobPhrases.length)];

export default function Home() {
    const token = localStorage.getItem("token");
    let userId = null;

    if (token) {
        try {
            const decoded = jwtDecode(token);
            userId = decoded.id || decoded.userId || decoded.sub;
            console.log("Decoded userId is:", userId);

        } catch (err) {
            console.error("Invalid token:", err);
            
        }
    }

    return (
        <>
        <div className="home-container">
            <h2 className="profile-header"> {randomPhrase} </h2>
            <h1 className="profile-header"> <i> Welcome to JobSwipe! </i> </h1>
            <ul className="uiBox">
                <li>
                    <a href={`/userDetails/${userId}`} className="uiLink">
                        <img className="uiImage" src={require('../assets/images/profileLink.jpg')} alt="View User Profile" />
                    </a>
                    <br /><a href={`/userDetails/${userId}`} className="uiLink">View User Profile</a>
                </li>

                <li>
                    <a href={`/swipe/${userId}`} className="uiLink">
                        <img className="uiImage" src={require('../assets/images/SwipeMode.jpg')} alt="Swipe" />
                    </a>
                    <br /><a href={`/swipe/${userId}`} className="uiLink">Swipe</a>
                </li>

                <li>
                    <a href={`/messages/${userId}`} className="uiLink">
                        <img className="uiImage" src={require('../assets/images/Messages.jpg')} alt="Messages" />
                    </a>
                    <br /><a href={`/messages/${userId}`} className="uiLink">Messages</a>
                </li>

                <li>
                    <a href={`/applicationHistory/${userId}`} className="uiLink">
                        <img className="uiImage" src={require('../assets/images/PreviouslyApplied.jpg')} alt="Application History" />
                    </a>
                    <br /><a href={`/applicationHistory/${userId}`} className="uiLink">Application History</a>
                </li>
            </ul>
            </div>
        </>
    );
}