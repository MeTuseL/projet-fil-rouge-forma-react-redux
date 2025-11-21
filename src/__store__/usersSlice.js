import { createSlice } from '@reduxjs/toolkit';

// initial state
const initialState = {
    initialData: [],
    list: [],
    filteredList: []
};
// slice
const usersSlice = createSlice({
    name: 'users',
    initialState,
    reducers : {
        setUsers(state, action) {
            state.list = action.payload;
            state.filteredList = action.payload;
            state.initialData = [...action.payload];
        },
        
        addUser(state, action) {
            state.list.push(action.payload);
            state.filteredList.push(action.payload);
        },
        removeUser(state, action) {
            state.list = state.list.filter(user => user.id !== action.payload);
            state.filteredList = state.filteredList.filter(user => user.id !== action.payload);
        },
        filterUsers(state, action) {
            const searchTerm = action.payload.toLowerCase();
            state.filteredList = state.list.filter(user =>
                user.name.toLowerCase().includes(searchTerm) ||
                user.email.toLowerCase().includes(searchTerm)
            );
        },
        resetToInitialData(state) {
            state.list = [...state.initialData];
            state.filteredList = [...state.initialData];
        }
    }
});
// actions
export const { setUsers, addUser, removeUser, filterUsers, resetToInitialData } = usersSlice.actions;

// Selectors
export const selectUsers = (state) => state.users.list;
export const selectFindUser = (state, userId) => {
    const user = state.users.list.find(user => user.id === userId);
    return user ? user : null;
};
export const selectFilteredUsers = (state) => state.users.filteredList;
export const selectInitialData = (state) => state.users.initialData;
// reducer
export default usersSlice.reducer;