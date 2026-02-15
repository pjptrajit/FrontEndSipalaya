import React, { useEffect } from 'react'
import { useProductContext } from './useProductContext';
import { fetchProduct } from '../services/fetchProduct';


function useFetchProduct() {
    const { state, dispatch } = useProductContext();

    const isLoadingTrue = state.loading;
    

    useEffect(() => {
        const getData = async () => {
            if(!isLoadingTrue){
            dispatch({type: "isLoading"});
            // console.log(state.loading);
            }
            const data = await fetchProduct();
            // console.log(data.success);
            const isTrue = data.success ?? null;
            // console.log(isTrue);

            if (isTrue) {
                dispatch({ type: true, payload: data });
            }

            if (!isTrue) {
                dispatch({ type: false, payload: data.message });
            }

            if (isTrue == null) {
                dispatch({ type: null, payload: data });
            }

        }
        getData();
    }, [dispatch]);
}

export default useFetchProduct