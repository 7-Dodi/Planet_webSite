import { Button } from "@/components/ui/button";

function App() {
  return (
    <div className="relative grid grid-cols-1 md:grid-cols-2 items-center min-h-screen bg-black text-white overflow-hidden">
      {/* Texto */}
      <div className="z-10 flex flex-col justify-center px-8 md:pl-20 space-y-8">
        <h1 className="text-8xl md:text-14xl font-extrabold leading-tight tracking-tight">
          Design your <br /> own network
        </h1>
        <p className="text-gray-300 max-w-md text-lg md:text-xl">
          We build systems that process data at the speed of thought. Fast,
          adaptive, and built to scale with the world.
        </p>
        <Button
          size="lg"
          className="rounded-full bg-white text-black hover:bg-gray-200 transition-colors w-fit"
        >
          Get Started
        </Button>
      </div>

      {/* Spline 3D */}
      <div className="absolute right-0 top-0 w-[120%] h-full overflow-hidden">
        <iframe
          src="https://my.spline.design/planetcopy-tPs4XpUbofBuAxJ0tLvzHrqV/"
          width="100%"
          height="100%"
          className="scale-125 translate-x-1/4"
        ></iframe>
      </div>
    </div>
  );
}

export default App;
