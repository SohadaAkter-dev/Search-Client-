import { useEffect, useState } from 'react';
import './App.css' 
import ResponsivePagination from 'react-responsive-pagination';
import 'react-responsive-pagination/themes/classic.css';
import { getProducts } from './API/Api';
import { useSelector } from 'react-redux';

function App() { 
  let [searchKeyword,setsearchKeyword] = useState('null')
  let [perPage,setperPage] = useState(3)

  useEffect(()=>{
    getProducts(1,perPage,searchKeyword)
  },[])

  const handleSearch=(e)=>{
     setsearchKeyword(e.target.value)
     if(e.target.value.length===0){
      setsearchKeyword("null")
      getProducts(1,perPage,"null")
     }
  }
  const searchButton=()=>{
    getProducts(1,perPage,searchKeyword) 
  }
  const searchPerPage=(e)=>{
     setperPage(e.target.value)
     getProducts(1, e.target.value, searchKeyword)
  }

  const allproduct = useSelector((state)=>state.product.products)
  const total = useSelector((state)=>state.product.total)
  console.log(allproduct,total)

  // pagination start
  const [currentPage,setCurrentPage] = useState(1)
  const handlePageNumber = (pageNo)=>{
    setCurrentPage(pageNo);
    getProducts(pageNo,perPage,searchKeyword)
  }
  // pagination end
   
return(
  <div className='container mx-auto'>
    <div className='flex justify-between items-center bg-green-500 p-5 '>
      <div>
        <h1 className='text-4xl text-white capitalize'>Logo</h1>
      </div>
      <div className='flex items-cnter'>
        <input onChange={handleSearch} className='px-4 py-2 w-[400px] outline-none rounded-lg' type="text" placeholder='Type here...' />
        <button onClick={searchButton} className='ml-4 px-4 py-2 text-lg bg-white rounded-lg font-medium text-green-500'>Search</button>
      </div>
      <div className='flex items-cnter'>
         <select onChange={searchPerPage} className='outline-none rounded-lg px-4 p-2 text-lg bg-white text-green-500'>
         <option>Select Option</option>
         <option value="5">5 Per Page</option>
         <option value="10">10 Per Page</option>
         <option value="20">20 Per Page</option>
         </select>
      </div>
    </div>
    <div className='bg-green-500 bg-opacity-[.1] p-5 flex items-center justify-between flex-wrap'>
{
  allproduct.length>0
  ?
  
    allproduct.map((item,i)=>{
      return(
        <div key= {i}className='  w-[30%] bg-green-500 bg-opacity-[.3] rounded-lg p-5 border-b border-blue-500 mb-2 flex-wrap'>
      <h1 className='text-lg text-black font-bold'>Title: <span className='font-medium '>{item.title}</span></h1>
      <h1 className='text-lg text-black font-bold'>Category: <span className='font-medium '>{item.category}</span></h1>
      <h1 className='text-lg text-black font-bold'>Brand:<span className='font-medium '>{item.brand}</span></h1>
      <h1 className='text-lg text-black font-bold'>Price: <span className='font-medium '>{item.price}</span></h1>
      {/* <h1 className='text-lg text-black font-bold'>Item: <span className='font-medium '>{item.description}</span></h1>
      <h1 className='text-lg text-black font-bold'>{item.image}</h1>
      <h1 className='text-lg text-black font-bold'>Product Code: <span className='font-medium '>{item.productCode}</span></h1>
      <h1 className='text-lg text-black font-bold'>Remarks: <span className='font-medium '>{item.remarks}</span></h1> */}
    </div> 
      )
    })
  :
  <h1>Product not found</h1>
}


    
    </div>
    {/* pagination start */}
    <div className='container mx-auto'>
    <ResponsivePagination
      current={currentPage}
      total={Math.ceil(total[0]?.total/perPage)}
      onPageChange={handlePageNumber}
    />
    </div>
    {/* pagination end */}
  </div>
)
}

export default App 
