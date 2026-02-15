import {createContext, useReducer} from 'react';

export const GlobalContext = createContext();

export function ProductProvider({children}){

    
    const initialState = {
        data:[],
        error: null,
        loading: false,
        
    };
    console.log(initialState);

    function reducer(state, action){
        // console.log(action.payload.data)
        switch(action.type){
            case "isLoading":
                return {...state, loading: true}
            case true:
                return {...state, data: action.payload.data, loading:false};
            case false:
                return {...state, error: action.payload, loading:false};
            case null:
                return {...state, error: action.payload, loading:false};
        }
        
    }
  
    
    const[state, dispatch] = useReducer(reducer, initialState);
    return(
        <GlobalContext.Provider value={{ state, dispatch}}>
            {children}
        </GlobalContext.Provider>
    )
}