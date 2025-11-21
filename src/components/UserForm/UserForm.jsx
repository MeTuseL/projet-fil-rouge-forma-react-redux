import { useState } from "react";


function UserForm({ onAddUser }) {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [errors, setErrors] = useState("");
    const [role, setRole] = useState(""); // TP - Exo 2
    const [age, setAge] = useState(""); // Tp - Exo 5


    const handleSubmit = (e) => {
        e.preventDefault(); // Empêche le rechargement de la page
        
        if (name.trim() === "" || email.trim() === "" || role.trim() === "") // TP - Exo 2
        {
            setErrors("Les trois champs sont obligatoires.");
            return;
        }
        if (age.trim() === "" || isNaN(age) || parseInt(age) <= 0) // TP - Exo 5
        {
            setErrors("L'âge doit être un nombre entier positif.");
            return;
        }

        onAddUser({ name, email, role, age });

        // Réinitialiser les champs du formulaire
        setName("");
        setEmail("");
        setRole(""); // TP - Exo 2
        setAge(""); // TP - Exo 5
        setErrors("");
    }
    return (
        <>
            <form style={{margin: "15px"}} onSubmit={handleSubmit}>
                <div>
                    <label>Nom utilisaeur :
                        <input type="text" placeholder="Nom" value={name} onChange={(e) => setName(e.target.value)} />
                    </label>
                </div>
                <div>
                    <label>Email utilisaeur :
                        <input type="email" placeholder="email" value={email} onChange={(e) => setEmail(e.target.value)} />
                    </label>
                </div>
                {/* TP - Exo 2 */}
                {/* <div>
                    <label>Rôle utilisaeur :
                        <input type="text" placeholder="role" value={role} onChange={(e) => setRole(e.target.value)} />
                    </label>
                </div> */}
                <div>
                    <label>Rôle utilisateur :</label>
                    <select name="role" onChange={(e) => setRole(e.target.value)}>
                    <option value="">Sélectionner un rôle</option>
                    <option value="admin">Admin</option>
                    <option value="user">User</option>
                    <option value="guest">Guest</option>
                </select>
                </div>
                {/* TP - Exo 5 */}
                <div>
                    <label>Âge utilisateur :
                        <input type="text" placeholder="âge" value={age} onChange={(e) => setAge(e.target.value)} />
                    </label>
                </div>
                
                {errors && <p style={{ color: 'red' }}>{errors}</p>}
            
                <button style={{margin: "15px"}} type="submit">Ajouter un utilisateur</button>
            </form>
        </>
    )
}
export default UserForm;