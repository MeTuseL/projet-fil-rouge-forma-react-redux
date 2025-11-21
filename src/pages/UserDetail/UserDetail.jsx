import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import useDocumentTitle from "../../hooks/useDocumentTitle";
import { selectFindUser } from "../../__store__/usersSlice";
import { useSelector } from "react-redux";
function UserDetail() {
    const { id } = useParams();
    const user = useSelector((state) => selectFindUser(state, id));
    const navigate = useNavigate(); // Tp jour 3 - Bonus
    useDocumentTitle(`Users Manager - ${user ? user.name : "User Not Found"}`); // Tp jour 3 - Exo 3

    useEffect(() => {
        if (user === null) { 
            // navigate("*");
            navigate("/404");
        }      
    }, [user, navigate]);

    if (user === null) {
        return <div>Redirection...</div>
    }
    return (
        <>
            {/* Tp jour 3 - Bonus */}
            <div>
                <h1 className="title">Détail Utilisateur</h1>
                <p>Nom : {user.name}</p>
                <p>Email : {user.email}</p>
                <p>Rôle : {user.role}</p> 
                <p>Âge : {user.age}</p> 
            
            
                <button onClick={() => navigate("/users")}>Retour à la liste</button>
            </div>
        </>
    )
}

export default UserDetail