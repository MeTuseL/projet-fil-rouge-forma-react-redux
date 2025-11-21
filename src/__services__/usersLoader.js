import { fetchUsers } from "./api";

export async function loadUsers() {
        const storedUsers = localStorage.getItem("users");

        if (storedUsers) { // si ce n'est pas null
            try {
                const parsedUsers = JSON.parse(storedUsers);
                if (Array.isArray(parsedUsers) && parsedUsers.length > 0) {

                    return parsedUsers;
                }
            } catch (e) {
                console.error("JSON invalide dans le localStorage, appel API à la place", e);
            }
            
        }
        // rien dans le localStorage → appel API
        const data = await fetchUsers();
        localStorage.setItem("users", JSON.stringify(data));
        return data;
}