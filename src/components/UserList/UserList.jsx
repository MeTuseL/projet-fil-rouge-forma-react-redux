import UserItem from "../UserItem/UserItem"

function UserList({ users, onDeleteUser}) {
    //const { users, onDeleteUser } = props;
    return (
        
            <ul>
                {users.map(user => (
                    <UserItem 
                    key={user.id}
                    user={user}
                    onDeleteUser={onDeleteUser}
                    />
                ))}
                    
            </ul>
        
    )
}

export default UserList;