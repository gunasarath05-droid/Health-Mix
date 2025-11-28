import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { FaPlus, FaMinus } from "react-icons/fa";
import { FaRegTrashAlt } from "react-icons/fa"
import { BsTruck } from "react-icons/bs";
import { Link } from "react-router-dom";
import { CiWallet } from "react-icons/ci";
import { TiTick } from "react-icons/ti";

const Cart = () => {
    const { cart, increaseQty, decreaseQty, removeFromCart, totalAmount } =
        useContext(CartContext);

    return (
        <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 lg:grid-cols-3 gap-10">

            {/* LEFT — CART ITEMS */}
            <div className="lg:col-span-2">
                <h1 className="text-3xl font-bold mb-6">Shopping Cart</h1>

                {cart.map((item) => (
                    <div
                        key={item.id}
                        className="border border-gray-100 rounded-2xl p-5 mb-6 shadow-md bg-white"
                    >
                        <div className="flex items-center gap-5">

                            <img src={item.img} alt="" className="h-28 w-28 object-contain" />

                            <div className="flex-1">
                                <h2 className="text-xl font-semibold">{item.name}</h2>
                                <p className="text-gray-500 text-sm">Size: 500g</p>

                                {/* Quantity Row */}
                                <div className="flex items-center gap-3 mt-3">
                                    <button
                                        className="h-8 w-8 flex items-center justify-center text-gray-700 border border-gray-100 shadow-md"
                                        onClick={() => decreaseQty(item.id)}
                                    >
                                        <FaMinus size={13} />
                                    </button>

                                    <span className="font-semibold">{item.qty}</span>

                                    <button
                                        className="h-8 w-8 flex items-center justify-center text-gray-700 border border-gray-100 shadow-md"
                                        onClick={() => increaseQty(item.id)}
                                    >
                                        <FaPlus size={13} />
                                    </button>
                                </div>
                            </div>

                            {/* PRICE + DELETE */}
                            <div className="flex text-center items-center pt-12 gap-4">
                                <div>
                                    <p className="text-lg font-semibold text-green-600">
                                        ₹{item.price}
                                    </p>
                                    <p className="text-gray-500 text-sm">Save ₹400</p>
                                </div>

                                <button
                                    onClick={() => removeFromCart(item.id)}
                                    className="text-red-500 mt-3"
                                >
                                    <FaRegTrashAlt />
                                </button>
                            </div>

                        </div>
                    </div>
                ))}

                <Link to='/product' className="flex items-center cursor-pointer gap-2 mt-4 border w-full py-2 justify-center rounded-lg border-gray-50 shadow-md text-gray-700 font-medium">
                    ← Continue Shopping
                </Link>
            </div>

            {/* RIGHT — SUMMARY */}
            <div className="border border-gray-100 rounded-sm p-6 shadow-md h-fit space-y-3 bg-white">
                <h2 className="text-xl font-bold mb-4">Cart Summary</h2>

                <div className="flex justify-between mt-12 text-sm">
                    <p>Subtotal</p>
                    <p className="font-medium myGreen">₹{totalAmount}</p>
                </div>

                <div className="flex justify-between text-sm">
                    <p className="flex gap-2 items-center"><BsTruck className="font-semibold text-xl" />Shipping</p>
                    <p className="font-medium myGreen">₹60</p>
                </div>

                <div className="flex justify-between text-sm">
                    <p>Tax (11.5%)</p>
                    <p className="font-medium myGreen">₹{Math.round(totalAmount * 0.115)}</p>
                </div>

                <hr className="my-8 text-gray-400" />

                <div className="flex justify-between text-xl font-semibold py-2">
                    <p>Total</p>
                    <p className="text-green-600">
                        ₹{totalAmount + 60 + Math.round(totalAmount * 0.115)}
                    </p>
                </div>

                <button className="w-full mt-8 py-2 flex items-center justify-center gap-1 cursor-pointer bg-green-600 text-white rounded-full font-semibold">
                  <CiWallet className="text-2xl font-bold" />  Proceed to Checkout
                </button>

                {/* Extra info */}
                <div className="mt-12 text-sm text-gray-600 space-y-4">
                    <p className="flex gap-2"> <span className="p-0.5 text-xl rounded-full border-1 myGreen"><TiTick /></span> Secure Checkout</p>
                    <p className="flex gap-2"> <span className="p-0.5 text-xl rounded-full border-1 myGreen"><TiTick /></span> Free returns within 30 days</p>
                    <p className="flex gap-2"> <span className="p-0.5 text-xl rounded-full border-1 myGreen"><TiTick /></span> Customer support 24/7</p>
                </div>
            </div>
        </div>
    );
};

export default Cart;
