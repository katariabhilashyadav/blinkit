import React from 'react'
import { Link } from 'react-router-dom'
export default function Products() {
    

   const products = [
    {
      id: 1,
      name: "Amul Taaza Toned Milk",
      price: 62,
      oldPrice: 70,
      quantity: "1 L",
      image: "https://png.pngtree.com/png-clipart/20250209/original/pngtree-d-render-illustration-of-objects-with-transparent-background-premium-design-assets-png-image_20399135.png"
    },
    {
      id: 2,
      name: "Amul Butter",
      price: 55,
      oldPrice: 60,
      quantity: "100 g",
      image: "https://static.vecteezy.com/system/resources/thumbnails/023/294/056/small_2x/geometric-objects-in-summer-concept-in-trending-color-palette-for-advertising-with-generative-ai-photo.jpeg"
    },
    {
      id: 3,
      name: "Britannia Bread",
      price: 40,
      oldPrice: 45,
      quantity: "400 g",
      image: "https://thumbs.dreamstime.com/b/minimalist-composition-colorful-pebbles-glass-bowl-orange-cushion-stone-objects-white-background-arrangement-322611101.jpg"
    },
    {
      id: 4,
      name: "Fresh Eggs",
      price: 75,
      oldPrice: 85,
      quantity: "6 pieces",
      image: "https://www.printique.com/wp-content/uploads/2020/05/photo-prints-everyday-objects.jpg"
    },
   
  ]

  return (
    <section className="py-10">

      <div className="max-w-[1320px] mx-auto px-5">

        <h1 className="text-3xl font-bold mb-6">
          Dairy, Bread & Eggs
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

          {
            products.map((product) => {

              return (
                <div
                  key={product.id}
                  className="border border-gray-200 rounded-xl p-3 bg-white"
                >

                 
                  <div className="h-[180px] flex items-center justify-center">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-contain"
                    />
                  </div>

                  
                  <p className="text-xs text-gray-500 mt-3">
                    ⚡ 10 MINS
                  </p>

                 
                  <h2 className="font-semibold mt-2">
                    {product.name}
                  </h2>

                  {/* Quantity */}
                  <p className="text-sm text-gray-500 mt-1">
                    {product.quantity}
                  </p>

                  {/* Price */}
                  <div className="flex justify-between items-center mt-4">

                    <div>
                      <span className="font-bold">
                        ₹{product.price}
                      </span>

                      <span className="ml-2 text-xs text-gray-400 line-through">
                        ₹{product.oldPrice}
                      </span>
                    </div>

                    <Link  to={`/products/${product.id}`}
                     className="border border-green-600 text-green-600 px-4 py-1 rounded-lg font-bold">
                      VIEW
                    </Link>

                  </div>

                </div>
              )
            })

          }

        </div>

      </div>

    </section>
  )
}


