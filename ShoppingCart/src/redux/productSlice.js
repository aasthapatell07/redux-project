// const {createAsyncThunke} = require("@reduxjs/toolkit");
import {createAsyncThunk, createSlice} from "@reduxjs/toolkit";

export const fetchProducts = createAsyncThunk('products', async()=>{
    const resp= await fetch("http://localhost:5000/products");
     const jsonResp= await resp.json();
     console.log("API Data:", jsonResp);
     return jsonResp;
})
const initialState={
    items:[],
    status:undefined,
    error:null
}
const productSlice = createSlice({
    name:'productsSlice',
    initialState,
    extraReducers:(builder)=>{
        builder.addCase(fetchProducts.fulfilled,(state,action)=>{
            state.status='success';
            state.items=action.payload;
        })
        // builder.addCase(fetchProducts.rejected,(state,action)=>{
        //     state.status='error';
        //     state.error=action.error.message;
        // })  
    }
})
export default productSlice.reducer;