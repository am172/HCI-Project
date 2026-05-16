import Link from 'next/link'
import { Check } from 'lucide-react'

export default function OrderSuccess() {
    return (
        <main className="min-h-screen bg-white flex flex-col px-6 py-10 font-sans">
            <div className="flex-1 flex flex-col items-center justify-center mt-20">
                <div className="w-40 h-40 rounded-full bg-[#F5E6DC] flex items-center justify-center mb-12">
                    <div className="w-32 h-32 rounded-full bg-[#C38F6D] flex items-center justify-center">
                        <Check className="w-12 h-12 text-white" strokeWidth={1} />
                    </div>
                </div>

                <h1 className="text-[40px] font-medium text-black mb-4">
                    Order Placed
                </h1>

                <p className="text-[#5C3D2E] text-base">
                    Your order #853469 was placed successfully
                </p>
            </div>

            <div className="w-full flex flex-col gap-5 mt-auto mb-10">
                <Link
                    href="/order-status"
                    className="w-full bg-[#C38F6D] hover:bg-[#A37557] text-white py-5 rounded-xl text-xl font-medium flex items-center justify-center transition-colors"
                >
                    See Order Status
                </Link>

                <Link
                    href="/home"
                    className="w-full bg-black hover:bg-gray-900 text-white py-5 rounded-xl text-xl font-medium flex items-center justify-center transition-colors"
                >
                    Continue Shopping
                </Link>
            </div>
        </main>
    )
}