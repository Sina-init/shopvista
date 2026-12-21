import { useEffect, useState } from 'react'
import Search from '/src/assets/svg/icons/search'
import searchBoxCss from "./SearchBox.module.css"
export default function SearchBox() {
    const[products,setProducts]=useState([])
    const[orders,setOrders]=useState([])
    const[customers,setCustomers]=useState([])
    const[searchData,setSearchData]=useState("")
    const shortcut=e=>setSearchData(e.target.value)

    useEffect(()=>{
        fetch("https://dummyjson.com/products")
        .then(result=>result.json())
        .then(final=>setProducts(final.products))
        .catch(error=>console.error("Failed to fetch products:",error))
        fetch("https://dummyjson.com/carts")
        .then(result=>result.json())
        .then(final=>setOrders(final.carts))
        .catch(error=>console.error("Failed to fetch carts:",error))
        fetch("https://dummyjson.com/users")
        .then(result=>result.json())
        .then(final=>setCustomers(final.users))
        .catch(error=>console.error("Failed to fetch users:",error))
    },[])

    const showProductsResult=products.filter((product)=>{
       return ( searchData && product.title.toLowerCase().includes(searchData.toLowerCase()))
    })

    const showOrdersResult=orders.filter((order)=>{
        return( searchData && order.id.toString().includes(searchData) )
    })

    const showCustomersResult=customers.filter((customer)=>{
        return( searchData && customer.firstName.toLowerCase().includes(searchData.toLowerCase()))
    })
  return (
    <>
      <div className='col-12 col-md-6 col-lg-5 order-2 order-md-1 offset-lg-2 '>
          <div className={`position-relative ${searchBoxCss.searchWrapper}`}>
            <div className=' d-flex border rounded-pill overflow-hidden align-items-center'>
                <button type="button" className='d-flex align-items-center btn btn-link border-0 text-decoration-none text-muted ' style={{color:"#F3F4F6"}}><Search></Search></button>
                <input type="search" value={searchData} className='flex-grow-1 border-0 shadow-none form-control' placeholder='Search products,orders or customers ...  ' onChange={shortcut} id='search' name='search'/>
            </div>
            {searchData && (
                <div className={`position-absolute bg-white w-100 z-3 shadow-sm rounded-3 ${searchBoxCss.SearchBox}`} >
                    <span className='d-block'>Products:</span>
                    {showProductsResult.map((item)=>{

                        return(
                            <div key={item.id}>
                                <button type='button'  className='btn btn-link w-100 text-start d-flex text-decoration-none text-black gap-2' >
                                    <div className='d-flex justify-content-center align-items-center bg-light me-2'>
                                       <img src={item.thumbnail} alt={item.title} className={`${searchBoxCss.image}`} />
                                    </div>
                                     <div>
                                         <h3 className='mb-0 fs-6'>{item.title}</h3>
                                         <span className='text-muted'>{item.brand}</span>
                                         <span className='d-block fw-semibold'>${item.price}</span>
                                     </div>
                                </button>
                            </div>
                        )
                    })}
                    <span>Customers:</span>
                    {showCustomersResult.map((item)=>{
                            return(
                                <div key={item.id}>
                                    <button type='button'  className='btn btn-link w-100 text-start d-flex text-decoration-none text-black gap-2' >
                                        <div className='d-flex align-items-center'>
                                            <img  src={item.image}  alt={`${item.firstName} ${item.lastName}`} width={50} height={50} className={`rounded-circle me-2 ${searchBoxCss.image}`} />
                                            <span >{item.firstName} {item.lastName}</span>
                                        </div>
                                    </button>
                                </div>
                            )
                    })}
                    <span className='d-block'>Orders:</span>
                    {showOrdersResult.map((item)=>{
                        return(
                            <div key={item.id}>
                                <button type='button'  className='btn btn-link w-100 text-start d-flex text-decoration-none text-black gap-2' >
                                    <div className='d-flex align-items-center gap-3'>
                                        <span className="ps-4 fw-bold text-primary">#ORD-{item.id}</span>
                                        <span>User #{item.userId}</span>
                                        <span className={`text-muted `} >{item.totalQuantity} items</span>
                                    </div>
                                </button>
                            </div>
                        )
                    })}
                </div>
            )}
          </div>
        </div>

    </>
  )
}
