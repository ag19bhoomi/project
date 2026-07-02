//start cart items
//handle loading error
//track restro info
// upadte cart when user adds/remove items
//store delivery details

import {createSlice} from "@reduxjs/toolkit"


const initialState ={
    cartItems:[],
    restaurant:{},
    loading:false,
    error:null
}

const cartSlice = createSlice({
    name:"cart",
    initialState,
    reducers:{
        cartRequest:(state) =>{
            state.loading=true
        },
        cartSuccess:(stae,action)=>{
            state.loading = false,
            state.cartItems=action.payload.items,
            state.restaurant=action.payload.restaurant
        },
        cartFail:(staate,action)=>{
            state.loading=false,
            state.error=action.payload
        },
        updateCartSuccess:(state,action)=>{
            state.cartItems.payload.cart?.items || []
        },
        removeCartSuccess:(state,actions)=>{
            state.cartItems=action.payload?.cart?.items || []
        },
        clearCart:(stats) =>{
            state.cartItems=[]
        },
        clearErrors:(state)=>{
            state.error=null
        },
        saveDeliveryInfo:(state,action)=>{
            state.deliveryInfo=action.payload
        }
    }
})


export const{
    cartRequest,
    cartSuccess,
    cartFail,
    updateCartSuccess,
    removeCartSuccess,
    clearCart,
    clearErrors,
    saveDeliveryInfo
} = cartSlice.actions;

export default cartSlice.reducer