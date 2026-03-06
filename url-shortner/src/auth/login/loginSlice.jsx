import {createSlice, createAsyncThunk} from "@reduxjs/toolkit";
import axios from "axios";

const user = JSON.parse(localStorage.getItem('user'))

let initialState = {
    email:"",
    password:"",
};

const loginSlice = createSlice({
    name:"login",
    initialState,
    user: user? user: null,
    reducers:{
        setEmail:(state, action)=>{
            state.email = action.payload.email;
        },
        setPassword:(state, action)=>{
            state.password = action.payload.password;
        },

        LOGOUT: (state) => {
        state.email = null;
        state.password = null;
        state.isAuthenticated = false;
        },
        
    }
});

export const {setEmail, setPassword} = loginSlice.actions;
export default loginSlice.reducer;



