import Image from 'next/image'
import Link from 'next/link'
export default function SlideTwo() {
    return (
        <main className="relative min-h-screen bg-gray-200 flex flex-col justify-end">
            <div className="absolute inset-0 z-0">
                <Image
                    src="/watch-slide2.png"
                    alt="Classic Watch Background"
                    fill
                    className="object-cover object-center grayscale"
                    priority
                />
            </div>

            <div className="relative z-10 w-full px-6 pb-12 flex flex-col items-center">
                <h2 className="text-4xl text-center font-light leading-snug text-black mb-6 tracking-wide">
                    Unique Watches <br />
                    From Classic <br />
                    Collection
                </h2>

                <div className="flex items-center gap-4 mb-10">
                    <div className="w-4 h-4 rounded-full bg-[#5C3D2E]"></div>
                    <div className="w-4 h-4 rounded-full bg-[#E0E0E0]"></div>
                    <div className="w-4 h-4 rounded-full bg-[#E0E0E0]"></div>
                </div>

                <Link href="/slide-3" className="flex justify-center w-[90%] max-w-md bg-[#5C3D2E] hover:bg-[#4A3125] text-white py-4 rounded-xl text-2xl font-medium transition-colors duration-300 shadow-lg">
                    Next
                </Link>
            </div>
        </main>
    )
}