// Exo 4 - Créer une page “Contact” avec un formulaire
// Objectif :
// Créer une nouvelle page avec un formulaire simple

import { useState } from "react";
import useDocumentTitle from "../../hooks/useDocumentTitle";

function Contact() {
    // TP jour 3 - Exo 4
    const [name, setName] = useState("");
    const [firstName, setFirstName] = useState("");
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");
    const [submitted, setSubmitted] = useState(false);

    useDocumentTitle("Users Manager - Contact"); // Tp jour 3 - Exo 3

    const handleSubmit = (e) => { // TP jour 3 - Exo 4
        e.preventDefault(); 
        console.log("Nom :", name);
        console.log("Prénom :", firstName);
        console.log("Email :", email);
        console.log("Message :", message);
        setSubmitted(true);
    }   

    return (
        <>
            <h1 className="title">Contact</h1>
            <p>Envoyez-nous un message</p>
            <form style={{margin: "15px"}} onSubmit={handleSubmit}>
                <div>
                    <label>Nom :
                        <input type="text" placeholder="Nom" value={name} onChange={(e) => setName(e.target.value)} />
                    </label>
                </div>
                <div>
                    <label>Prénom :
                        <input type="text" placeholder="Prénom" value={firstName} onChange={(e) => setFirstName(e.target.value)} />
                    </label>
                </div>
                <div>
                    <label>Email :
                        <input type="email" placeholder="email" value={email} onChange={(e) => setEmail(e.target.value)} />
                    </label>
                </div>
                <div>
                    <label>Message :
                        <textarea placeholder="Votre message" value={message} onChange={(e) => setMessage(e.target.value)} />
                    </label>
                </div>
                <button type="submit">Envoyer</button>
            </form>
            {submitted && (
                <div>
                    <h2>Merci pour votre message, {name} !</h2>
                </div>
            )}

        </>
    )
}
export default Contact;