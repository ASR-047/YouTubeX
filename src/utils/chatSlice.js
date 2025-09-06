import { createSlice } from "@reduxjs/toolkit";
import { LIVE_CHAT_COUNT } from "./constants";

const chatSlice = createSlice({
    name : 'chat',
    initialState : {
        liveMessages : [],
    },
    reducers : {


        addLiveMessage : (state,action)=>{
                state.liveMessages.splice(LIVE_CHAT_COUNT,1);
            state.liveMessages.unshift(...action.payload);
        },
        clearMessage : (state)=>{
            state.liveMessages = [] 
        }
    }
});

export const {addLiveMessage,clearMessage} = chatSlice.actions;
export default chatSlice.reducer;   