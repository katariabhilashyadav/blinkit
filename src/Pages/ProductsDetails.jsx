import React from "react";
import { Link, useParams } from "react-router-dom";
import { products } from "../Data/ProductsData";

export default function ProductsDetails() {
  const { id } = useParams();

  const product = products.find(
    (item) => item.id === Number(id)
  );
  const addToCart = () => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.push(product);

    localStorage.setItem("cart", JSON.stringify(cart));

    alert("Product added to cart");
  };

  if (!product) {
    return (
      <section className="min-h-[70vh] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold">
            Product Not Found
          </h1>

          <Link
            to="/products"
            className="inline-block mt-5 bg-green-600 text-white px-6 py-3 rounded-lg"
          >
            Back to Products
          </Link>
        </div>
      </section>
    );
  }

  return (
  <section className="bg-gray-50 py-2">

  <div className="max-w-[300px] px-4">

    <div className="bg-white rounded-xl shadow-sm p-4">

      {/* Product Image */}
      <div className="h-[180px] bg-gray-100 rounded-lg flex items-center justify-center p-3">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-contain"
        />
      </div>

      {/* Product Details */}
      <div className="mt-3">

        <p className="text-xs text-green-600 font-semibold">
          ⚡ Delivery in 10 minutes
        </p>

        <h1 className="text-xl font-bold mt-1">
          {product.name}
        </h1>

        <p className="text-sm text-gray-500 mt-1">
          {product.quantity}
        </p>

        <div className="flex items-center gap-2 mt-2">
          <span className="text-xl font-bold">
            ₹{product.price}
          </span>

          <span className="text-sm text-gray-400 line-through">
            ₹{product.oldPrice}
          </span>
        </div>

        <button
          onClick={addToCart}
          className="w-full mt-3 bg-green-600 text-white py-2 rounded-lg font-bold"
        >
          Add to Cart
        </button>

      </div>

    </div>

  </div>

</section>
  );
}