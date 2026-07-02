//fetch cart
//Add items
//update quantity
//remove items
//handle loading errors

import api from "../../utils/api";

import{
    cartRequest,
    cartSuccess,
    cartFail,
    updateCartSuccess,
    removeCartSuccess,
    clearCart,
    clearErrors,
    saveDeliveryInfo
} from "../slices/cartSlice"

//fetch

export const fetchCartItems = () => async(dispatch) =>{
    try{
        dispatch(cartRequest());
        const {data} = await api.get("/v1/eats/cart/get-cart")
        dispatch(cartSuccess(data.data))
        console.log("CART API",data.data)
    }
    catch(error){
        dispatch(cartFail(error.response?.data?.message))
    }
}

//add cart items
//fooditemsId
//restaurant
//quantity


export const addItemToCart = (foodItemId, restaurantId,quantity) => async(dispatch,getState)=>{
    try{
        dispatch(cartRequest());
        const{user} = getState().uset;
        const{data} = await api.post("/v1/eats/cart/add-to-cart",{
            user:user._id,
            foodItemId,
            restaurantId,
            quantity
        })
        dispatch(cartSuccess(data.cart))
    }
    catch(error){
         dispatch(cartFail(error.response?.data?.message))
    }
}

//update cart quantity
export const updateartQuantity = (foodItemId,quantity) => async(dispatch,getState)=>{
    try{
        const{user} = getState().uset;
        const{data} = await api.post("/v1/eats/cart/update-cart-items",{
            user:user._id,
            foodItemId,
            quantity
        })
        dispatch(updateCartSuccess(data.cart))
    }
    catch(error){
         dispatch(cartFail(error.response?.data?.message))
    }
}
// remove item from cart

export const removeItemFromCart = (foodItemId) => async(dispatch,getState)=>{
    try{
        dispatch(cartRequest());
        const{user} = getState().uset;
        const{data} = await api.delete("/v1/eats/cart/delete-cart-item",{
            data:{
            user:user._id,
            foodItemId
            }
        })
        dispatch(removeCartSuccess(data))
    }
    catch(error){
         dispatch(cartFail(error.response?.data?.message))
    }
}
