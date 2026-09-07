import { createSlice } from "@reduxjs/toolkit";
import type { RegisterForm } from "../../pages/RegisterPage";


export interface RegisterState{
    user: RegisterForm,    
}