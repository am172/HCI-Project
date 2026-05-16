import { Menu, ShoppingCart, Share2, Camera, Star } from 'lucide-react'
import Link from 'next/link'

export default function ProductPage() {
    return (
        <main className="min-h-screen bg-[#BDBDBD] flex flex-col font-sans">
            <header className="flex justify-between items-center px-6 pt-10 pb-4">
                <Menu className="w-8 h-8 text-black" strokeWidth={2.5} />
                <h1 className="text-lg font-bold text-black tracking-wider">PRODUCT PAGE</h1>
                <div className="relative">
                    <ShoppingCart className="w-8 h-8 text-black" strokeWidth={2.5} />
                    <span className="absolute -top-2 -right-2 bg-[#D4A373] text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full">
                        1
                    </span>
                </div>
            </header>

            <div className="relative flex-1 flex justify-center items-center w-full min-h-[45vh]">
                <Share2 className="absolute top-4 left-6 w-6 h-6 text-black" strokeWidth={2} />

                <div className="absolute bottom-10 left-6 bg-[#D4A373] p-3 rounded-full">
                    <Camera className="w-6 h-6 text-black" />
                </div>

                <div className="absolute right-6 flex flex-col gap-3">
                    <div className="w-3 h-3 rounded-full bg-white opacity-60"></div>
                    <div className="w-3 h-3 rounded-full bg-white opacity-60"></div>
                    <div className="w-3 h-3 rounded-full bg-white opacity-60"></div>
                    <div className="w-3 h-3 rounded-full bg-white opacity-60"></div>
                    <div className="w-3 h-3 rounded-full bg-[#6B4F3B]"></div>
                </div>

                <img
                    src="/Group 17.png"
                    alt="Watch"
                    className="w-2/3 object-contain drop-shadow-2xl mix-blend-multiply"
                />
            </div>

            <div className="bg-white rounded-t-[40px] px-8 pt-10 pb-12 flex flex-col items-center text-center mt-auto">
                <h2 className="text-2xl font-extrabold text-black leading-tight mb-4">
                    The Ambassador<br />Heritage 1950
                </h2>

                <div className="flex items-center gap-3 mb-6">
                    <div className="flex text-black">
                        <Star className="w-5 h-5 fill-black" />
                        <Star className="w-5 h-5 fill-black" />
                        <Star className="w-5 h-5 fill-black" />
                        <Star className="w-5 h-5 fill-black" />
                        <Star className="w-5 h-5" />
                    </div>
                    <span className="text-[#C29F8A] text-xs font-medium">1280 Review</span>
                </div>

                <p className="text-gray-500 text-xs leading-relaxed mb-8">
                    Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.
                </p>

                <div className="text-2xl font-extrabold text-[#8C6246] mb-8">
                    $349.90
                </div>

                <Link href="/cart" className="w-full bg-[#8C6246] text-white py-5 rounded-2xl text-xl font-bold hover:bg-[#704E38] transition-colors flex justify-center">
                    Add to Cart
                </Link>
            </div>
        </main>
    )
}