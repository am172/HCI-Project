import { Menu } from 'lucide-react'
import Link from 'next/link'

export default function CartPage() {
    return (
        <main className="min-h-screen bg-black flex flex-col font-sans">
            <header className="flex justify-between items-center px-6 pt-10 pb-6 text-white">
                <Menu className="w-8 h-8" strokeWidth={2.5} />
                <h1 className="text-xl font-medium mx-auto pr-8">Cart</h1>
            </header>

            <div className="flex-1 bg-white rounded-t-[35px] px-6 pt-8 pb-16 flex flex-col">

                <div className="flex justify-between items-center mb-2">
                    <h2 className="text-sm font-extrabold text-black">Shipping to</h2>
                    <span className="text-[#C29F8A] text-xs font-medium cursor-pointer">Change</span>
                </div>
                <div className="mb-4">
                    <p className="text-sm text-gray-700">October City , Cairo<br />Egypt</p>
                </div>
                <div className="border-b border-gray-300 mb-6"></div>

                <div className="flex justify-between items-center mb-2">
                    <h2 className="text-sm font-extrabold text-black">Pay with card</h2>
                    <span className="text-[#C29F8A] text-xs font-medium cursor-pointer">Change</span>
                </div>
                <div className="mb-4">
                    <p className="text-sm text-gray-700">XXXX - XXXX - XXXX - 5698</p>
                </div>
                <div className="border-b border-gray-300 mb-6"></div>

                <h2 className="text-sm font-extrabold text-black mb-4">Order Details</h2>
                <div className="flex flex-col gap-4 mb-6">
                    <div className="flex items-center gap-4">
                        <div className="bg-[#F6F6F6] w-20 h-20 rounded-xl flex items-center justify-center p-2">
                            <img src="/Group 16.png" />
                        </div>
                        <div>
                            <p className="font-extrabold text-black text-sm">Rolex Ambassador</p>
                            <p className="text-[#C29F8A] font-extrabold text-sm mt-1">250$</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="bg-[#F6F6F6] w-20 h-20 rounded-xl flex items-center justify-center p-2">
                            <img src="/Group 16.png" />
                        </div>
                        <div>
                            <p className="font-extrabold text-black text-sm">Rolex Ambassador</p>
                            <p className="text-[#C29F8A] font-extrabold text-sm mt-1">320$</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="bg-[#F6F6F6] w-20 h-20 rounded-xl flex items-center justify-center p-2">
                            <img src="/Group 16.png" />
                        </div>
                        <div>
                            <p className="font-extrabold text-black text-sm">Rolex Ambassador</p>
                            <p className="text-[#C29F8A] font-extrabold text-sm mt-1">150$</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="bg-[#F6F6F6] w-20 h-20 rounded-xl flex items-center justify-center p-2">
                            <img src="/Group 16.png" />
                        </div>
                        <div>
                            <p className="font-extrabold text-black text-sm">Rolex Ambassador</p>
                            <p className="text-[#C29F8A] font-extrabold text-sm mt-1">200$</p>
                        </div>
                    </div>
                </div>
                <div className="border-b border-gray-300 mb-6"></div>

                <h2 className="text-sm font-extrabold text-black mb-4 uppercase tracking-wider">SHIPPING METHOD</h2>
                <div className="flex flex-col gap-5 mb-8">
                    <label className="flex items-center justify-between cursor-pointer">
                        <div className="flex items-center gap-3">
                            <input type="radio" name="shipping" className="w-5 h-5 accent-black" defaultChecked />
                            <span className="text-sm text-gray-700">Standard Shipping</span>
                        </div>
                        <span className="text-[#C29F8A] text-sm">Free</span>
                    </label>
                    <label className="flex items-center justify-between cursor-pointer">
                        <div className="flex items-center gap-3">
                            <input type="radio" name="shipping" className="w-5 h-5 accent-black" />
                            <span className="text-sm text-gray-700">Express (5 days)</span>
                        </div>
                        <span className="text-[#C29F8A] text-sm">$30.00</span>
                    </label>
                    <label className="flex items-center justify-between cursor-pointer">
                        <div className="flex items-center gap-3">
                            <input type="radio" name="shipping" className="w-5 h-5 accent-black" />
                            <span className="text-sm text-gray-700">Premium (1 day)</span>
                        </div>
                        <span className="text-[#C29F8A] text-sm">$50.00</span>
                    </label>
                </div>
                <div className="border-b border-gray-300"></div>
            </div>

            <div className="bg-black text-white px-6 pt-6 pb-10 rounded-t-[30px] -mt-10 relative z-10">
                <div className="flex justify-between items-center mb-4">
                    <span className="text-sm font-bold">Subtotal</span>
                    <span className="text-sm font-bold">$1500.00</span>
                </div>
                <div className="flex justify-between items-center mb-6">
                    <span className="text-sm font-bold">Shipping</span>
                    <span className="text-sm font-bold">$50.00</span>
                </div>
                <div className="flex justify-between items-center mb-8">
                    <span className="text-base font-extrabold">Total to pay</span>
                    <span className="text-base font-extrabold">$1550.00</span>
                </div>
                <Link href="/order-success" className="w-full bg-[#8C6246] text-white py-4 rounded-xl text-xl font-bold hover:bg-[#704E38] transition-colors flex justify-center">
                    Place order
                </Link>
            </div>
        </main>
    )
}