import { createSlice } from "@reduxjs/toolkit";
const initialState = {
  // value:0,
  items:localStorage.getItem('cart') ? JSON.parse(localStorage.getItem('cart')) : []
};

const addToCartSlice = createSlice({
  name: "addToCart",
  initialState,
    reducers: {
        addItem:(state,action)=>{
        //  state.value += 1;  // action performed
        console.log(action.payload);
        state.items.push(action.payload)
        localStorage.setItem('cart',JSON.stringify(state.items))
        },
        removeItem:(state,action)=>{
            const cartData=state.items.filter(item=> item._id!=action.payload._id)  // action performed
            state.items=cartData;
            localStorage.setItem('cart',JSON.stringify(state.items))
        },
        clearAllItem:(state)=>{
         state.items = [];  // action performed
        }
    }
});

export const {addItem, removeItem, clearAllItem} = addToCartSlice.actions;
//we export action
export default addToCartSlice.reducer; // we export reducer 