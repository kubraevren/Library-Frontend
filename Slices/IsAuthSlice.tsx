import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    isAuth: false,
    user:null
}

const isAuthSlice = createSlice({
    name: "isAuth",
    initialState,
    reducers: {
        login: (state, action) => {
            state.isAuth = true;
            state.user=action.payload;
        },
        logout:(state)=>{
            state.isAuth=false;
            state.user=null;
        }
    }
})

export default isAuthSlice.reducer;
export const { login,logout } = isAuthSlice.actions;

//kullanıcı giriş yaptı mı?