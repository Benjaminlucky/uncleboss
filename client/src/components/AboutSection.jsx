"use client";
import React from "react";
import { motion } from "framer-motion";
import aboutImg from "/coconutChips.jpeg"; // <-- replace path with your image

export default function AboutSection() {
  return (
    <section className="relative w-full min-h-screen bg-[var(--color-brown-50)] overflow-hidden">
      {/* Subtle striped background */}
      <div className="absolute inset-0 "></div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-20 space-y-16">
        {/* About Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-brown-900)]">
            About UncleBoss Ventures Limited
          </h2>
          <div className="mx-auto mt-2 w-16 h-[2px] bg-[var(--color-brown-400)]"></div>
          <p className="mt-6 max-w-3xl mx-auto text-[var(--color-brown-800)] leading-relaxed">
            Founded in 2023, UncleBoss Ventures Limited is a dynamic
            agro-processing and export company committed to transforming
            Nigeria’s rich agricultural resources into high-quality, globally
            competitive products. We specialize in creating healthy, natural,
            and delicious coconut-based foods, serving as a vital link between
            Nigerian farmers and the global marketplace.
          </p>
        </motion.div>

        {/* Core Promise Banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
          className="bg-[var(--color-brown-900)] text-center py-16 rounded-2xl shadow-lg relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-[repeating-linear-gradient(90deg,rgba(255,255,255,0.05)_0,rgba(255,255,255,0.05)_60px,transparent_60px,transparent_120px)] opacity-20"></div>
          <div className="relative z-10">
            <p className="text-sm uppercase text-[var(--color-brown-200)] tracking-wider">
              Core Promise
            </p>
            <h3 className="mt-3 text-2xl md:text-3xl font-semibold text-[var(--color-brown-50)]">
              Delivering quality, taste, and trust — <br /> in every shipment.
            </h3>
          </div>
        </motion.div>

        {/* Mission and Vision */}
        <div className="grid md:grid-cols-2 gap-10 items-center">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="space-y-10">
              <div>
                <h4 className="text-xl font-semibold text-[var(--color-brown-900)]">
                  Our Mission
                </h4>
                <p className="mt-2 text-[var(--color-brown-800)] leading-relaxed">
                  To harness Nigeria’s rich agricultural bounty, producing and
                  exporting premium, healthy, and authentic food products that
                  meet international standards — while creating sustainable
                  value for our local farmers and global partners.
                </p>
              </div>

              <div>
                <h4 className="text-xl font-semibold text-[var(--color-brown-900)]">
                  Our Vision
                </h4>
                <p className="mt-2 text-[var(--color-brown-800)] leading-relaxed">
                  To become a globally recognized leader in Nigerian
                  agro-processed goods and raw commodities — known for our
                  reliability, innovation, and lasting partnerships.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="flex justify-center md:justify-end"
          >
            <img
              src={aboutImg}
              alt="Coconut-based snacks"
              className="rounded-2xl shadow-lg object-cover max-w-full h-auto"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
