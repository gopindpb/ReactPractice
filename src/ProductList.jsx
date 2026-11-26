
import React, { useEffect, useState } from 'react'
import axios from 'axios'

const ProductList = ({ search }) => {
    const [productData, setProductData] = useState([])
    const [categories, setCategories] = useState('')
    const[priceSort,setPriceSort] = useState("")

    useEffect(() => {
        fetchProductData()
    }, [])

    const fetchProductData = async () => {
        let { data } = await axios(`https://dummyjson.com/products`)
        setProductData(data.products)
    }


    let prodCategories = productData.map((prod) => {
        return prod.category
    })

    prodCategories = new Set(prodCategories);

    prodCategories = [...prodCategories]

    const categoryHandler = (e)=>{
        setCategories(e.target.value)
    }

    const priceSortHandler = (e)=>{
        setPriceSort(e.target.value)
    }
    
   
    

    const term = search.trim().toLowerCase();
    const filteredProduct = productData.filter((prod) => {
        const searchMatch = prod.title.toLowerCase().includes(term)
        const categoryMatch = categories === "" || prod.category === categories
        return searchMatch && categoryMatch
    })

  const priceSorted =  [...filteredProduct]

  priceSorted.sort((a,b)=>{
        switch (priceSort) {
            case 'lowtohigh':
               return a.price - b.price
            case 'hightolow':
               return b.price - a.price
             case 'default':
                return 0 
            default:
                return 0 
        }
    })

    console.log(priceSort);
    return (
        <>

            <a href="/">Go back</a>

            <select onChange={categoryHandler}>
                <option value="" selected disabled>Select Category</option>
                {

                    prodCategories && prodCategories.length > 0 && prodCategories.map((category, _i) => (
                        <option value={category} key={_i}>
                            {category}
                        </option> 
                    ))
                    
                }
            </select>

            <select onChange={priceSortHandler}>
                <option value="default">
                    Default
                </option>
                <option value="lowtohigh">
                    Price -- Low to High
                </option>
                <option value="hightolow">
                    Price -- High to Low
                </option>
            </select>

            <div className='text-center ms-5' style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3,1fr)',
                gap: '1 rem'
            }}>

                {
                    priceSorted && priceSorted.length > 0
                        ? priceSorted.map((prod, _i) => (
                            <div className="card mt-5" style={{ width: "18rem" }} key={_i}>
                                <div className="card-body m-3">
                                    <img src={prod.thumbnail} className="card-img" alt={prod.title} />
                                    <div className="text-center">
                                        <h3 className="mt-2 mb-0">{prod.title}</h3>
                                        <h5 className="mt-2 mb-0 text-center">Category : {prod.category}</h5>
                                        <h6 className="mt-2 mb-0 text-center">Price : {prod.price}</h6>
                                    </div>
                                </div>
                            </div>
                        ))
                        : <h3>Data Not Found</h3>
                }
            </div>
        </>
    )
}

export default ProductList
