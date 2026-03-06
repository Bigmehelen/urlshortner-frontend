import {createSlice} from '@reduxjs/toolkit'

let initialState = {
    userName: "",
    email:"",
    password:""
};

const loginSlice = createSlice({
    name:"register",
    initialState,
    reducers:{
        setUserName:(state, action)=>{
            state.userName = action.payload;
        },
        setEmail:(state, action)=>{
            state.email = action.payload;
        },
        setPassword:(state, action)=>{
            state.password = action.payload;
        },
        
    }
});

export const {setUserName, setEmail, setPassword} = loginSlice.actions;
export default loginSlice.reducer;