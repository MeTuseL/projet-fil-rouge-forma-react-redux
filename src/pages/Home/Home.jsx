import { useSelector } from "react-redux";
import useDocumentTitle from "../../hooks/useDocumentTitle";
import { selectUsers } from "../../__store__/usersSlice";

function Home() {
    const element = <span>Ravie de vous accueillir</span>
    useDocumentTitle("Users Manager - Accueil"); // Tp jour 3 - Exo 3  
    const users = useSelector(selectUsers);
    const countUsers = users.length;
    return (
        <>
        <h1 className='title'>Users Manager</h1>
            <p> Bienvenue dans l'application de gesion d'utilisateurs.</p>
            {element}
            <p style={{ color: "rgb(205, 84, 84)", 
                fontWeight: "bold", 
                fontSize: "25px"}}>
                    Nombre total d'utilisateurs : {countUsers}
                    </p>
        </>
    )
}
export default Home;