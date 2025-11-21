import { useEffect, useState } from 'react'
import UserList from '../../components/UserList/UserList.jsx';
import UserForm from '../../components/UserForm/UserForm.jsx';
import useDocumentTitle from '../../hooks/useDocumentTitle.js';
import { createUser, deleteUser, fetchUsers } from '../../__services__/api.js';
import { useDispatch, useSelector } from 'react-redux';
import { setUsers, 
    addUser, 
    removeUser, 
    selectFilteredUsers,
    filterUsers,
    resetToInitialData, 
    selectInitialData} from '../../__store__/usersSlice.js';


function Users() {
    const filteredUsers = useSelector(selectFilteredUsers);

    const dispatch = useDispatch();

    const [loading, setLoading] = useState (true);
    const [search, setSearch] = useState(""); // TP - Exo 1.1

    useDocumentTitle("Users Manager - Utilisateurs"); // Tp jour 3 - Exo 3

    const handleDeleteUser = async (id) => {
        const success = await deleteUser(id); // TP jour4 - Exo 4
        if (!success) return;
        dispatch(removeUser(id));
    }
    const handleAddUser = async (user) => {
        const createdUser = await createUser(user); // TP jour4 - Exo 3
        dispatch(addUser(createdUser));
    }
    // TP - Exo 4(Bonus) Bouton pour remettre les données d'origine
    const handleResetUsers = async () => {
        setSearch("");
        dispatch(resetToInitialData());
    };

    // filtrage des users 
    useEffect(() => {
        dispatch(filterUsers(search));                              
        }, [search,dispatch]) 

    // appel api
    useEffect(() => { 
        fetchUsers().then((data) => {
            dispatch(setUsers(data));
        }).finally(() => setLoading (false));
    }, []) 

    
    if (loading) {
        return <div>Chargement...</div>
    }
    return (
        <>
        <div> 
            <h1 className='title'>Gestion des utilisateurs</h1>
            {/* TP - Exo 4(Bonus) Bouton pour remettre les données d'origine */}
            <button 
                onClick={handleResetUsers} 
                style={{ marginLeft: '10px', padding: '5px 10px', marginTop: '10px', backgroundColor: 'rgb(205, 84, 84)' }}
            >
                Réinitialiser les données
            </button>
            <br />
            {/* TP - Exo 1.2 */}
            <label className='title-label'>Rechercher un utilisateur: </label>
            <input 
              placeholder='Rechercher...' 
              value={search} 
              onChange={(e) => setSearch(e.target.value)} 
            /> 
      </div>
      <div>
            <h2 className='subTitle'>Liste des utilisateurs</h2>
            <UserList  users={filteredUsers} onDeleteUser={handleDeleteUser}/>
            
        </div> 
        <div>
          <h2 className='subTitle'>Formulaire</h2>
              <UserForm onAddUser={handleAddUser}/>
          </div>    
        </>
    )
}
export default Users;