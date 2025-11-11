"use client";
import React from "react";
import { motion } from "framer-motion";
import {
  FaStore,
  FaCertificate,
  FaHandshake,
  FaUtensils,
  FaCheckCircle,
  FaGlobe,
} from "react-icons/fa";
import impact1 from "/cargoShip.jpg";
import impact2 from "/plantain.jpg";
import impact3 from "/vegetables.jpg";
import futureImg from "/future.jpg";

export default function WhyChooseUsAndImpact() {
  const fadeUp = {
    hidden: { opacity: 0, y: 30, filter: "blur(8px)" },
    visible: { opacity: 1, y: 0, filter: "blur(0px)" },
  };

  return (
    <section className="bg-[var(--color-brown-50)] py-20 px-6">
      <div className="max-w-7xl mx-auto text-center space-y-20">
        {/* Why Choose Us */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-brown-900)] mb-4">
            Why Choose Us
          </h2>
          <p className="text-[var(--color-brown-800)] max-w-2xl mx-auto mb-12">
            Trusted by partners worldwide for our quality, reliability, and
            authentic Nigerian tastes.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 bg-[var(--color-brown-900)] p-6 rounded-2xl shadow-md">
            {[
              {
                icon: <FaStore />,
                title: "One-Stop Shop",
                desc: "Comprehensive range of coconut-based products.",
              },
              {
                icon: <FaCertificate />,
                title: "Quality Assured",
                desc: "Strict quality control for export standards.",
              },
              {
                icon: <FaHandshake />,
                title: "Reliable Export Partner",
                desc: "Trusted partnerships built on transparency.",
              },
              {
                icon: <FaUtensils />,
                title: "Authentic Taste",
                desc: "Pure Nigerian ingredients, naturally processed.",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-[var(--color-brown-50)] p-8 rounded-lg flex flex-col items-center justify-center text-center hover:bg-[var(--color-brown-800)] transition-all duration-300"
              >
                <div className="text-6xl mb-3">{item.icon}</div>
                <h4 className="font-semibold text-lg">{item.title}</h4>
                <p className="text-sm opacity-90 mt-1">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Our Impact */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          transition={{ duration: 0.7, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-[var(--color-brown-900)] mb-4">
            Our Impact
          </h2>
          <p className="text-[var(--color-brown-800)] max-w-2xl mx-auto mb-12">
            Creating meaningful change through quality, sustainability, and
            authentic Nigerian excellence.
          </p>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
            {[
              { img: impact1, title: "Transforming International Standards" },
              { img: impact2, title: "Empowering Local Communities" },
              { img: impact3, title: "Preserving Nigerian Agriculture" },
            ].map((item, index) => (
              <motion.div
                key={index}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300"
              >
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-52 object-cover"
                />
                <div className="bg-[var(--color-brown-900)] text-[var(--color-brown-50)] py-3 px-4">
                  <h4 className="font-semibold">{item.title}</h4>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Our Future Plans */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-left md:text-left flex flex-col md:flex-row items-center md:items-start gap-10"
        >
          <div className="flex-1 space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-brown-900)]">
              Our Future Plans
            </h2>
            <p className="text-[var(--color-brown-800)]">
              Focused on growth, diversification, and global recognition for
              Nigerian-made quality.
            </p>

            <ul className="space-y-4 text-[var(--color-brown-800)]">
              <li className="flex items-start gap-3 text-xl">
                <FaGlobe className="text-[var(--color-brown-500)] mt-1" />
                <span>
                  Expand our footprint as a leading exporter of Nigerian foods
                  in international markets.
                </span>
              </li>
              <li className="flex items-start gap-3 text-xl">
                <FaCheckCircle className="text-[var(--color-brown-500)] mt-1" />
                <span>
                  Obtain top-tier food safety certifications like HACCP and ISO
                  22000.
                </span>
              </li>
              <li className="flex items-start gap-3 text-xl">
                <FaUtensils className="text-[var(--color-brown-500)] mt-1" />
                <span>
                  Broaden our catalogue to feature more unique Nigerian
                  delicacies.
                </span>
              </li>
            </ul>
          </div>

          <div className="flex-1">
            <img
              src={futureImg}
              alt="Future Plans"
              className="w-full h-80 object-cover rounded-xl shadow-md"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
