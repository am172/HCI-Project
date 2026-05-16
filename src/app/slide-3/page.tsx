import Image from 'next/image'
import Link from 'next/link'
export default function SlideThree() {
    return (
        <main className="relative min-h-screen bg-black flex flex-col items-center">
            <div className="absolute inset-0 z-0">
                <Image
                    src="/watch-slide3.png"
                    alt="Rolex Signature Look"
                    fill
                    className="object-cover object-center grayscale opacity-60"
                    priority
                />
            </div>

            <div className="relative z-10 w-full p-8 pt-20 flex flex-col items-center h-screen justify-between">
                <h2 className="text-3xl text-center font-light tracking-wide text-white">
                    add a signature <br /> to your look
                </h2>

                <div className="flex flex-col items-center w-full pb-10">
                    <div className="flex items-center gap-4 mb-12">
                        <div className="w-3 h-3 rounded-full bg-gray-500"></div>
                        <div className="w-3 h-3 rounded-full bg-[#6B4F3B]"></div>
                        <div className="w-3 h-3 rounded-full bg-gray-500"></div>
                    </div>

                    <div className="w-full max-w-sm flex flex-col gap-4">
                         <Link href="/signup" className="w-full border border-white text-white py-4 rounded-xl text-xl font-medium hover:bg-white hover:text-black transition-all flex justify-center">
                            Sign In
                        </Link>
                        <Link href="/signup" className="w-full border border-white text-white py-4 rounded-xl text-xl font-medium hover:bg-white hover:text-black transition-all flex justify-center">
                            Sign Up
                        </Link>
                    </div>
                </div>
            </div>
        </main>
    )
}

