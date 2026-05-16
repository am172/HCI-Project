import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'

export default function CreateAccount() {
    return (
        <main className="min-h-screen bg-black flex flex-col">
            <div className="p-8 flex items-center gap-6">
                <Link href="/slide-3" className="w-10 h-10 border border-white rounded-full flex items-center justify-center">
                    <ArrowLeft className="text-white w-6 h-6" />
                </Link>
                <h1 className="text-white text-2xl font-bold tracking-widest uppercase">
                    CREAT ACCOUNT
                </h1>
            </div>

            <div className="flex-1 bg-white rounded-t-[40px] p-10 flex flex-col pt-12">
                <h2 className="text-3xl font-bold text-black mb-12">
                    Creat Your Account
                </h2>

                <div className="space-y-8 flex-1">
                    <div className="border-b border-gray-300 pb-2">
                        <input
                            type="text"
                            placeholder="Username"
                            className="w-full text-xl text-gray-400 outline-none"
                        />
                    </div>
                    <div className="border-b border-gray-300 pb-2">
                        <input
                            type="email"
                            placeholder="Email"
                            className="w-full text-xl text-gray-400 outline-none"
                        />
                    </div>
                    <div className="border-b border-gray-300 pb-2">
                        <input
                            type="password"
                            placeholder="Password"
                            className="w-full text-xl text-gray-400 outline-none"
                        />
                    </div>
                    <div className="border-b border-gray-300 pb-2">
                        <input
                            type="tel"
                            placeholder="Phone Number"
                            className="w-full text-xl text-gray-400 outline-none"
                        />
                    </div>
                </div>

                <div className="mt-10 space-y-4">
                    <Link href="/home" className="w-full bg-[#5C3D2E] text-white py-5 rounded-xl text-2xl font-bold flex justify-center">
                        Sign Up
                    </Link>

                    <Link href="/home" className="w-full bg-black text-white py-5 rounded-xl text-xl font-medium flex items-center justify-center gap-4">
                        <img src="https://www.gstatic.com/images/branding/product/1x/gsa_512dp.png" alt="Google" className="w-6 h-6" />
                        Continue With Google
                    </Link>
                </div>
            </div>
        </main>
    )
}