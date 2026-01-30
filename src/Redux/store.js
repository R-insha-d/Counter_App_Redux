import { configureStore } from "@reduxjs/toolkit";
import counterSliceReducer from "./Slices/counterSlice"

const store =configureStore({
    reducer:{
        counterReducer:counterSliceReducer,
    }
})


export default store 