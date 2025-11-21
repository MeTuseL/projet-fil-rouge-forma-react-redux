import { useState } from "react";
import ConfirmModal from "../ConfirmModal/ConfirmModal";
import { Link } from "react-router-dom";

function UserItem(props) {
    const  { user, onDeleteUser } = props;
    const role = user.role ?? "non défini";  // TP - Exo 3
    const age = user.age ?? "non défini";    // TP - Exo 5  


    //TP - Exo 3 - Avec modal
    const [isModalOpen, setIsModalOpen] = useState(false);
    const handleOpenModal = () => {
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
    };
    
    const handleConfirmDelete = () => {
        onDeleteUser(user.id);
        handleCloseModal(); 
    };
    return (
        <>
            <li>
                {user.name} - EMAIL : {user.email} - ROLE : {role} - AGE : {age}
                <Link to={`/user/${user.id}`} style={{margin: "5px"}}> Voir en détail</Link>
                <button style={{margin: "5px"}} onClick={handleOpenModal}> Supprimer</button>
            </li>

            {isModalOpen && (
                <ConfirmModal 
                    message={`Êtes-vous sûr de vouloir supprimer l'utilisateur \n"${user.name}"\n ?`} 
                    onConfirm={handleConfirmDelete} 
                    onCancel={handleCloseModal}     
                />
            )}
        </>
    )
}
export default UserItem;