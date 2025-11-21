// import mockedUsers from '../__mocks__/users.json';

// export function fetchUsers() {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             resolve(mockedUsers);
//         }, 2000);
//     });
// }

const API_URL = 'http://localhost:3001/users';

export async function fetchUsers() { // TP jour 4 - Exo 2
    const response = await fetch(API_URL);
    if (!response.ok) {
        throw new Error('Erreur lors de la récupération des utilisateurs');
    }
    const data = await response.json();
    return data;
}
export async function createUser(user) { // TP jour 4 - Exo 3
    const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(user),
    })
    if (!response.ok) {
        throw new Error('Erreur lors de la création de l\'utilisateur');
    }
    const data = await response.json();
    return data; // renvoie l'user créé
}
export async function deleteUser(id) { // TP jour 4 - Exo 4
    const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
    });
    if (!response.ok) {
        throw new Error('Erreur lors de la suppression de l\'utilisateur');
    }
    return true;
}