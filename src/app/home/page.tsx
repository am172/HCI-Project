import Link from 'next/link'
import { Menu, Search, ChevronRight, Bookmark, Home, LayoutGrid, ShoppingCart, Settings } from 'lucide-react'

export default function HomePage() {
    return (
        <main className="min-h-screen bg-black flex flex-col font-sans relative pb-24">
            <header className="flex justify-between items-center p-6 text-white pb-10">
                <Menu className="w-8 h-8" />
                <Search className="w-7 h-7" />
            </header>

            <div className="flex-1 bg-white rounded-t-[35px] pt-10 px-6 flex flex-col">
                <div className="text-center mb-10">
                    <h1 className="text-3xl font-bold text-black mb-2">world of luxury</h1>
                    <p className="text-[#D4B29E] font-medium text-sm">find the best watch for your wrist</p>
                </div>

                <div className="mb-10">
                    <div className="flex justify-between items-center mb-5">
                        <h2 className="text-lg font-extrabold text-black">categories</h2>
                        <div className="flex items-center text-[#D4B29E]">
                            <span className="text-xs font-bold">see All</span>
                            <ChevronRight className="w-4 h-4 ml-1" />
                        </div>
                    </div>
                    <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
                        <Link href="/product" className="flex-shrink-0 w-40 block">
                            <div className="bg-[#F6F6F6] h-44 rounded-2xl p-4 flex items-center justify-center mb-3">
                                <img
                                    src="/Group 16.png"
                                    alt="Metalic Strap"
                                    className="object-contain h-full mix-blend-multiply"
                                />
                            </div>
                            <p className="text-center text-sm font-bold text-black">
                                Metalic Strap <span className="text-[#D4B29E] font-medium text-xs">(58)</span>
                            </p>
                        </Link>

                        <Link href="/product" className="flex-shrink-0 w-40 block">
                            <div className="bg-[#F6F6F6] h-44 rounded-2xl p-4 flex items-center justify-center mb-3 relative">
                                <img
                                    src="/Group 16.png"
                                    alt="Classic Watches"
                                    className="object-contain h-full mix-blend-multiply"
                                />
                                <Bookmark className="absolute bottom-3 right-3 w-5 h-5 text-black fill-black" />
                            </div>
                            <p className="text-center text-sm font-bold text-black">
                                Classic Watches <span className="text-[#D4B29E] font-medium text-xs">(160)</span>
                            </p>
                        </Link>
                    </div>
                </div>

                <div>
                    <div className="flex justify-between items-center mb-5">
                        <h2 className="text-lg font-extrabold text-black">Top Deals</h2>
                        <div className="flex items-center text-[#D4B29E]">
                            <span className="text-xs font-bold">see All</span>
                            <ChevronRight className="w-4 h-4 ml-1" />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <Link href="/product" className="block">
                            <div className="bg-[#F6F6F6] h-48 rounded-xl relative flex items-center justify-center mb-3">
                                <div className="absolute top-0 right-0 bg-[#C29F8A] text-white text-[11px] font-bold px-3 py-1.5 rounded-bl-lg rounded-tr-xl">
                                    30 %
                                </div>
                                <img
                                    src="/Group 16.png"
                                    alt="Rolex Ambassador"
                                    className="object-contain h-[80%] mix-blend-multiply"
                                />
                            </div>
                            <p className="text-xs font-bold text-black mb-1">Rolex Ambassador</p>
                            <p className="text-sm text-[#C29F8A] font-bold">250$</p>
                        </Link>

                        <Link href="/product" className="block">
                            <div className="bg-[#F6F6F6] h-48 rounded-xl relative flex items-center justify-center mb-3">
                                <div className="absolute top-0 right-0 bg-[#C29F8A] text-white text-[11px] font-bold px-3 py-1.5 rounded-bl-lg rounded-tr-xl">
                                    50 %
                                </div>
                                <img
                                    src="/Group 16.png"
                                    alt="Rolex Ambassador"
                                    className="object-contain h-[80%] mix-blend-multiply"
                                />
                            </div>
                            <p className="text-xs font-bold text-black mb-1">Rolex Ambassador</p>
                            <p className="text-sm text-[#C29F8A] font-bold">210$</p>
                        </Link>

                        <Link href="/product" className="block">
                            <div className="bg-[#F6F6F6] h-48 rounded-xl relative flex items-center justify-center mb-3">
                                <div className="absolute top-0 right-0 bg-[#C29F8A] text-white text-[11px] font-bold px-3 py-1.5 rounded-bl-lg rounded-tr-xl">
                                    30 %
                                </div>
                                <img
                                    src="/Group 16.png"
                                    alt="Rolex Ambassador"
                                    className="object-contain h-[80%] mix-blend-multiply"
                                />
                            </div>
                            <p className="text-xs font-bold text-black mb-1">Rolex Ambassador</p>
                            <p className="text-sm text-[#C29F8A] font-bold">350$</p>
                        </Link>

                        <Link href="/product" className="block">
                            <div className="bg-[#F6F6F6] h-48 rounded-xl relative flex items-center justify-center mb-3">
                                <div className="absolute top-0 right-0 bg-[#C29F8A] text-white text-[11px] font-bold px-3 py-1.5 rounded-bl-lg rounded-tr-xl">
                                    50 %
                                </div>
                                <img
                                    src="/Group 16.png"
                                    alt="Rolex Ambassador"
                                    className="object-contain h-[80%] mix-blend-multiply"
                                />
                            </div>
                            <p className="text-xs font-bold text-black mb-1">Rolex Ambassador</p>
                            <p className="text-sm text-[#C29F8A] font-bold">110$</p>
                        </Link>
                    </div>
                </div>
            </div>

            <nav className="fixed bottom-0 w-full max-w-md mx-auto bg-white border border-gray-200 px-6 py-4 flex justify-between items-center rounded-t-[30px] z-50">
                <div className="bg-[#E6D8CE] p-3 rounded-[18px]">
                    <Home className="w-6 h-6 text-black" strokeWidth={2.5} />
                </div>
                <LayoutGrid className="w-6 h-6 text-black" />
                <Link href="/cart">
                    <ShoppingCart className="w-6 h-6 text-black cursor-pointer" />
                </Link>
                <Bookmark className="w-6 h-6 text-black" />
                <Settings className="w-6 h-6 text-black" />
            </nav>
        </main>
    )
}