export default function Help(){
    
    let faqData = null;

    faqData = {
        experience: [
            {
                question: "How to know if I got the job?",
                answer: "Employeer will direct message you in the messages tab. You can also view application history for more details on specific job.",
            },
            {
                question: "How can I edit my profile?",
                answer: "Click on the profile square and scroll down to edit profile",
            },
            {
                question: "Can I message employeers directly?",
                answer: "No however if an employeer has show intrest in your application they will be able to initiate a conversation with you.",
            },
            {
                question: "How can increase my odds of getting an offer?",
                answer: "Make sure your profile has as much relavent details to the role you are trying attain. Make sure your meta data is well filled out.",
            }
        ],
    }


    return(
        <>
            <div className="help-container">
            
                <div className="profile-header">
                <h1>Help</h1>
                    <h2>Watch our JobSwipe tutorial video: </h2>
                    <p> https://youtube.com/officaljobswipechannel/how2jobswipe </p>

                    <div className="profile-section">
                    <h2>FAQ </h2>
                    {faqData.experience.map((question, index) => (
                    <div key={index} className="experience">
                        <h3>{question.question}</h3>
                        <p><em>{question.answer}</em></p>
                    </div>
                ))}
                </div> 

                </div>
            </div>
        </>
    )
}
