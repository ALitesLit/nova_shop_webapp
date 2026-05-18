import { createSlice } from "@reduxjs/toolkit";


const initialState: {
    userData: any,
    userId: number | null,
    nick: string | null
} = {
    userData: null,
    userId: null,
    nick: null
};


const dataSlice = createSlice({
    name: "data",
    initialState,
    reducers: {
        changeUserData (state: DataState, action) {
            state.userData = action.payload;
        },
        
        changeUserId (state: DataState, action) {
            state.userId = action.payload;
        }
    }
});


export const { changeUserData, changeUserId } = dataSlice.actions;
export type DataState = typeof initialState;

export default dataSlice.reducer;