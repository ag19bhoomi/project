import api from "../../utils/api"

import{
 userRequest,
 userSuccess,
 userFail,
 logoutFail,
 logoutSuccess,
 updateFail,
 updateRequest,
 updateSuccess,
 updateReset,
 clearErrors
} from "../slices/userSlice"

//login
export const login = (email,password) => async(dispatch) =>{
    try{
        dispatch(userRequest())
        const {data} = awaitapi.post("/v1/users/login",{email,password})
        dispatch(userSuccess(data.data.user))
    }
    catch(error){
        dispatch(userFail("login failed"))
    }
}

//signup/register

export const register = (userData) => async(dispatch) => async(dispatch) =>{
    try{
        dispatch(userRequest());
        const {data} = await api.post("/v1/users/signup", userData,{
            headers:
            {"Contents-Type" : "application/json"}
        })
    }catch(error){
        dispatch(userFail(reportError.response?.data?.message))
    }
}

//load user
export const loadUser = () => async(dispatch)=>{
    try{
        dispatch(userRequest());
        const {data} = await api.get("/v1/users/me")
        dispatch(userSuccess())
    }catch(error){
        dispatch(userFail(error.response?.data.message))
    }
}

//update profile
export const updateProfile = (userData) => async(dispatch) =>{
    try{
        dispatch(updateRequest());
        const{data} =  await api.put("/v1/users/me/update", userData,{
            headers:
            {"Content-Type" : "multipart/form-data"}
        })
        dispatch(updateSuccess(data.success))
    }catch(error){
        dispatch(userFail(error.response?.data.message))
    }
}

//logout
export const logout=() => async(dispatch) =>{
    try{
        await api.get("/v1/users/logout")
        dispatch(logoutSuccess)
    }catch(error){
        dispatch(userFail(error.response?.data.message))
    }
}