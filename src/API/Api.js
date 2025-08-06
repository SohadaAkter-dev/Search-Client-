 import axios from "axios"
import { toast } from "react-toastify" 
import { setProducts, setTotal } from "../redux/ProductSlice"
import { store } from "../redux/store"
const baseURL = "https://search-pagination.onrender.com/api/v1";
 
export async function getProducts(pageNumber,perPage,searchKeyword){
  try{
    const url = `https://search-pagination.onrender.com/api/v1/product-list/${pageNumber}/${perPage}/${searchKeyword}`
    const result = await axios.get(url)
    if(result.status===200){
      if(result.data.status=="success"){
        if(result.data.data[0].rows.length>0){
          store.dispatch(setProducts(result.data.data[0].rows))
          store.dispatch(setTotal(result.data.data[0].total))
        }
        else{
          store.dispatch(setProducts([]))
          store.dispatch(setTotal(0))
        }
      }
    }
    else{
    toast.error("something went wrong")
    }
  }
  catch(error){
   console.log(error)
  }
}