"use client";
import React from "react";
import { motion } from "framer-motion";

// Import images (replace with real image paths)
import coconutBite from "/coconutChips.jpeg";
import coconutCandy from "/coconutChips.jpeg";
import coconutChips from "/coconutChips.jpeg";
import chocolateSnack from "/coconutChips.jpeg";
import grains from "/coconutChips.jpeg";
import noodles from "/coconutChips.jpeg";
import dryFish from "/coconutChips.jpeg";
import nigerianDrinks from "/coconutChips.jpeg";
import spices from "/coconutChips.jpeg";

export default function ProductPortfolio() {
  const fadeUp = {
    hidden: { opacity: 0, y: 40, filter: "blur(8px)" },
    visible: { opacity: 1, y: 0, filter: "blur(0px)" },
  };

  return (
    <section className="w-full bg-[var(--color-brown-50)] py-20 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto text-center space-y-16">
        {/* Header */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-brown-900)]">
            Product Portfolio
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-[var(--color-brown-800)] leading-relaxed">
            From natural coconut products to premium Nigerian exports — we bring
            you the best of our farms.
          </p>
        </motion.div>
      </div>

      {/* Full-Width Brown Section */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        transition={{ duration: 0.8, delay: 0.1 }}
        viewport={{ once: true }}
        className="w-screen relative left-[50%] right-[50%] -mx-[50vw] bg-[var(--color-brown-900)] py-20"
      >
        <div className="max-w-7xl mx-auto text-center">
          <h3 className="text-2xl font-semibold text-[var(--color-brown-50)] mb-10">
            Manufactured Coconut-Based Products
          </h3>

          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8 px-6 md:px-10">
            {[
              {
                img: coconutBite,
                title: "Coconut Bites",
                desc: "A nutritious twist on a traditional staple.",
              },
              {
                img: coconutCandy,
                title: "Coconut Candy",
                desc: "A sweet, chewy, and natural energy snack.",
              },
              {
                img: coconutChips,
                title: "Coconut Chips",
                desc: "Crispy, oven-baked slices of pure coconut.",
              },
              {
                img: chocolateSnack,
                title: "Chocolate-Coated Snacks",
                desc: "Coconut chips coated in mouth-watering chocolate.",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                transition={{ duration: 0.7, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-[var(--color-brown-800)] rounded-xl overflow-hidden shadow-md hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
              >
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-4 text-[var(--color-brown-50)]">
                  <h4 className="font-semibold text-lg">{item.title}</h4>
                  <p className="text-sm opacity-90 mt-1">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Export & Supply Division */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        transition={{ duration: 0.8, delay: 0.2 }}
        viewport={{ once: true }}
        className="max-w-7xl mx-auto text-center space-y-10 mt-20"
      >
        <h3 className="text-2xl font-semibold text-[var(--color-brown-900)]">
          Export & Supply Division
        </h3>
        <p className="text-[var(--color-brown-800)] max-w-3xl mx-auto">
          We export premium agricultural and consumer goods to the global market
          — sustainably sourced and proudly Nigerian.
        </p>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
          {[
            {
              img: grains,
              title: "Grains & Oilseeds",
              desc: "Guinea corn, Ogbono, Egusi",
            },
            {
              img: noodles,
              title: "Instant & Convenience Foods",
              desc: "Pasta, Cereal, Noodles",
            },
            { img: dryFish, title: "Proteins", desc: "Dry Fish" },
            {
              img: nigerianDrinks,
              title: "Beverages",
              desc: "Traditional Nigerian drinks",
            },
            {
              img: spices,
              title: "Spices & Condiments",
              desc: "Rich blend of fresh Nigerian spices",
            },
          ].map((item, index) => (
            <motion.div
              key={index}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              transition={{ duration: 0.7, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="rounded-xl overflow-hidden shadow-md bg-[var(--color-brown-100)] hover:shadow-lg hover:-translate-y-2 transition-all duration-300"
            >
              <img
                src={item.img}
                alt={item.title}
                className="w-full h-40 object-cover"
              />
              <div className="p-4 text-left">
                <h4 className="font-semibold text-[var(--color-brown-900)] text-base">
                  {item.title}
                </h4>
                <p className="text-sm text-[var(--color-brown-700)] mt-1">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
