import { createSlice } from "@reduxjs/toolkit";
import type { RootState } from "../api/store";

export interface InitialState {
    value: string
}    

const initialState: InitialState = {
    value: ''
}

const tokenSlice = createSlice({
    name: 'token',
    initialState,
    reducers: {
        setToken: (state, action) => {
            state.value = action.payload
        }
    }
})

export const tokenReducer = tokenSlice.reducer
export const { setToken } = tokenSlice.actions
export const selectToken = (state : RootState) => state.token