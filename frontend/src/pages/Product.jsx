import React, { useContext, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { ShopContext } from '../context/ShopContext'
import RalatedProducts from '../components/RalatedProducts'

const Product = () => {
  const { productId } = useParams()
  const { products,currency,addToCart } = useContext(ShopContext)

  const [productData, setProductData] = useState(null)
  const [image, setImage] = useState('')
  const [size, setSize] = useState('')

  const fetchProductData = () => {
    if (products && products.length > 0) {
      const foundProduct = products.find((item) => item._id === productId)
      if (foundProduct) {
        setProductData(foundProduct)
        setImage(foundProduct.image[0])
      }
    }
  }

  useEffect(() => {
    fetchProductData()
  }, [productId, products])

  return productData ? (
    <div className="border-t-2 pt-10 transition-opacity ease-in duration-500 opacity-100">
      {/* ===== Product Details Section ===== */}
      <div className="flex flex-col sm:flex-row gap-12 sm:gap-12">
        
        {/* ==== Product Images ==== */}
        <div className="flex-1 flex flex-col-reverse sm:flex-row gap-3">
          
          {/* Small Thumbnails */}
          <div className="flex sm:flex-col overflow-x-auto sm:overflow-y-scroll justify-between sm:justify-normal">
            {productData.image.map((item, idx) => (
              <img
                key={idx}
                src={item}
                alt="thumbnail"
                onClick={() => setImage(item)}
                className="w-[24%] sm:mb-3 flex-shrink-0 cursor-pointer rounded-md hover:opacity-80 transition"
              />
            ))}
          </div>

          {/* Main Image */}
          <div className="flex-1 flex justify-center">
            <img
              src={image}
              alt="product"
              className="w-full max-w-md rounded-lg object-cover"
            />
          </div>
        </div>

        {/* ==== Product Info (optional area for name, price, etc.) ==== */}
         <div className="flex-1">
          <h2 className="text-2xl font-semibold mb-3">{productData.name}</h2>
          <p className="text-gray-600 mb-2">{productData.description}</p>
          <p className="text-xl font-bold text-green-700 mb-5">
            {currency}{productData.price}
          </p>
          <div className='flex flex-col gap-4 my-8'>
            <p>Select Size</p>
            <div className='flex gap-2'>
              {productData.sizes.map((item,idx)=>(
                <button onClick={()=>setSize(item)} className={`border py-2 px-4 bg-gray-100 ${item === size ? 'border-orange-500':''}`} key={idx}>{item}</button>
              ))}

            </div>

          </div>
          <button onClick={()=>addToCart(productData._id,size)} className="bg-black text-white px-6 py-2 rounded-md hover:bg-gray-800 transition">
            Add to Cart
          </button>
          <hr className='mt-8 sm:w-4/5' />
          <div className='text-sm text-gray-500 mt-5 flex flex-col gap-1'>
            <p>100% Orignal Product.</p>
            <p>Cash On delivery is avaliable on this product.</p>
            <p>Easy return and exchange policy within 7 days.</p>

          </div>
        </div> 
      </div>

{/* description */}
<div className='mt-20'>
  <div className='flex'>
    <b className='border px-5 py-3 text-sm'>Description</b>
    <p className='border px-5 py-3 text-sm'>Reviews (122)</p>
  </div>
  <div className='flex flex-col gap-4 border px-6 py-6 text-sm text-gray-500'>
    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Libero facere animi illo molestiae est at nihil voluptatum quasi! Placeat, quod.</p>
    <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Dolor, nobis!</p>

  </div>

</div>

     {/* display realted product */}
     
     <RalatedProducts category={productData.category} subCategory={productData.subCategory}/>


    </div>
  ) : (
    <div className="opacity-0"></div>
  )
}

export default Product
