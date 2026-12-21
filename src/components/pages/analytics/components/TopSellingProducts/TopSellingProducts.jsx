import topSellingProductsCss from "./TopSellingProducts.module.css"

const mockProduct=
[
  {
    id: 1,
    name: "Wireless Noise Cancelling Earbuds",
    category: "Electronics",
    price: 129.99,
    stock: 45,
    sales: 320,
    status: "Active",
    rating: 4.8,
    image: "https://cdn.dummyjson.com/products/images/mobile-accessories/Apple%20AirPods%20Max%20Silver/thumbnail.png",
    dateAdded: "2026-01-15"
  }
]
export default function TopSellingProducts() {
  return (
    <>
        <div className='bg-white p-3'>
            <div className='d-flex justify-content-between align-items-center mb-3'>
              <h3 className='fs-6'>Top Selling Products</h3>
              <button className={`btn btn-link ${topSellingProductsCss.button} text-decoration-none text-primary small`}>View All</button>
            </div>
            <div className={`d-flex ${topSellingProductsCss.product} p-2`}>
              <div className={`bg-light me-3`}>
                <img className={`${topSellingProductsCss.image}`} src={mockProduct[0].image} alt={mockProduct[0].name}/>
              </div>
              <div className='flex-grow-1 me-3'>
                <h3 className='fs-6 mb-0'>{mockProduct[0].name}</h3>
                <div className='d-flex justify-content-between'>
                  <div>
                    <span className={`text-muted opacity-50 ${topSellingProductsCss.text1}`}>SalesCount:{mockProduct[0].sales}</span>
                    <span className={`d-block text-muted opacity-50 ${topSellingProductsCss.text1}`}>${mockProduct[0].price}</span>
                  </div>
                  <div>
                    <span className={`${topSellingProductsCss.text2}`}>${mockProduct[0].price}</span>
                    {/* profit or loss */}
                    <span className={`d-block text-success ${topSellingProductsCss.text3}`}>+18.54%</span>
                  </div>
                </div>
              </div>
            </div>
        </div>
    </>
  )
}
