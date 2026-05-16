import Image from 'next/image'
import Link from 'next/link'
export default function Home() {
  return (
    <main className="relative min-h-screen bg-black text-white">
      <div className="absolute inset-0 z-0">
        <Image
          src="/start.png"
          alt="Vintage Watch Background"
          fill
          className="object-cover object-center opacity-70 filter grayscale"
          priority
        />
      </div>

      <div className="relative z-10 flex flex-col justify-between min-h-screen p-8 pt-16">
        <div className="max-w-xl">
          <p className="text-xs font-light tracking-widest uppercase text-gray-200">
            Latest Fation Statement
          </p>
          <h1 className="mt-4 text-4xl md:text-5xl font-bold leading-tight">
            Universal Timekeepers <br /> of the world
          </h1>
        </div>

        <div className="w-full flex justify-center pb-12">
          <Link href="/slide-2" className="bg-[#6B4F3B] hover:bg-[#5C4233] text-white px-20 py-4 rounded-lg text-2xl font-medium transition-colors duration-300">
          Start
        </Link>
        </div>
      </div>
    </main>
  )
}