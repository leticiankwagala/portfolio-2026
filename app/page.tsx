export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
      {/* This is your Hero Section */}
      <h1 className="text-5xl font-bold tracking-tight">
        Hi, I'm Leticia.
      </h1>
      <p className="mt-4 text-lg text-gray-400 max-w-md">
        I'm a Junior Front-End Developer building clean, modern web experiences.
      </p>
      
      <div className="mt-8 flex gap-4">
        <button className="px-6 py-3 bg-white text-black rounded-full font-medium hover:bg-gray-200 transition">
          View My Work
        </button>
        <button className="px-6 py-3 border border-white/20 rounded-full font-medium hover:bg-white/10 transition">
          Contact Me
        </button>
      </div>
    </div>
  );
}