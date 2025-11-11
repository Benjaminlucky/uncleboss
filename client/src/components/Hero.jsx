import React from "react";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center text-center overflow-hidden"
    >
      {/* Background Video */}
      <video
        className="absolute inset-0 w-full h-full object-cover"
        src="/coconutfarm.mp4" // 👈 Replace this with your video file path
        autoPlay
        muted
        loop
        playsInline
      ></video>

      {/* Overlay for readability */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl px-6 text-white">
        <h1 className="text-5xl md:text-6xl font-extrabold mb-6">
          Healthy. Natural. Delicious.
        </h1>

        <p className="text-lg md:text-xl font-medium leading-relaxed mb-10">
          Bringing the authentic taste of Nigeria to the world — through
          premium, coconut-based and agro-processed foods.
        </p>

        {/* Buttons */}
        <div className="flex flex-col md:flex-row gap-4 justify-center">
          <button className="px-8 py-4 bg-[var(--color-brown-600)] hover:bg-[var(--color-brown-700)] text-white font-semibold rounded-md transition-colors">
            Explore Our Products
          </button>
          <button className="px-8 py-4 bg-white text-[var(--color-brown-700)] font-semibold rounded-md hover:bg-[var(--color-brown-100)] transition-colors">
            Partner With Us
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
