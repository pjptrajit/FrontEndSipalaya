import {useContext } from "react";
import { GlobalContext } from "../context/ProductContext";

export function useProductContext(){
    return useContext(GlobalContext);
}