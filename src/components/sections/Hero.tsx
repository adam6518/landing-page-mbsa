"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  CheckCircle2,
  MoveUpRight,
} from "lucide-react";

const whatsappNumber = "6288808975035";

const whatsappMessage = encodeURIComponent(
  "Halo PT. Mitra Boga Sejahtera Abadi, saya ingin mengetahui informasi produk dan kebutuhan pengadaan.",
);

const featuredProduct = {
  name: "Patin",
  category: "PRODUK IKAN",
  image: "/images/products/patin-4.png",
};

export default function Hero() {
  const reduceMotion = useReducedMotion();

  const reveal = {
    hidden: {
      opacity: 0,
      y: reduceMotion ? 0 : 22,
    },
    visible: {
      opacity: 1,
      y: 0,
    },
  };

  return (
    <section className="hero-section" id="beranda">
      {/* Background Decoration */}
      <div className="hero-orb hero-orb-one" aria-hidden="true" />
      <div className="hero-orb hero-orb-two" aria-hidden="true" />

      <div className="hero-grid shell">
        {/* LEFT CONTENT */}
        <div className="hero-content">
          <motion.div
            className="eyebrow"
            variants={reveal}
            initial="hidden"
            animate="visible"
            transition={{
              duration: 0.55,
              delay: 0.08,
            }}
          >
            <span className="eyebrow-dot" />
            MITRA PENGADAAN BAHAN PANGAN
          </motion.div>

          <motion.h1
            variants={reveal}
            initial="hidden"
            animate="visible"
            transition={{
              duration: 0.72,
              delay: 0.16,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            Bahan pangan berkualitas,
            <span className="headline-accent">
              {" "}
              untuk bisnis yang terus bertumbuh.
            </span>
          </motion.h1>

          <motion.p
            className="hero-description"
            variants={reveal}
            initial="hidden"
            animate="visible"
            transition={{
              duration: 0.62,
              delay: 0.28,
            }}
          >
            PT. Mitra Boga Sejahtera Abadi berkomitmen mendukung kebutuhan
            pengadaan bahan makanan melalui konsistensi kualitas, pemantauan
            harga, dan layanan yang responsif.
          </motion.p>

          <motion.div
            className="hero-actions"
            variants={reveal}
            initial="hidden"
            animate="visible"
            transition={{
              duration: 0.6,
              delay: 0.39,
            }}
          >
            <a className="button button-primary" href="#produk">
              Jelajahi Produk
              <ArrowUpRight size={17} />
            </a>

            <a
              className="button button-secondary"
              href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Konsultasikan Kebutuhan
              <MoveUpRight size={16} />
            </a>
          </motion.div>

          <motion.div
            className="hero-proof"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              duration: 0.6,
              delay: 0.58,
            }}
          >
            <span className="proof-icon">
              <CheckCircle2 size={17} />
            </span>

            <span>
              Berorientasi pada kualitas, harga, dan kemitraan jangka panjang
            </span>
          </motion.div>
        </div>

        {/* RIGHT VISUAL */}
        <motion.div
          className="hero-visual"
          initial={
            reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 18 }
          }
          animate={{
            opacity: 1,
            scale: 1,
            y: 0,
          }}
          transition={{
            duration: 0.9,
            delay: 0.22,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          {/* Visual Header */}
          <div className="visual-topline">
            <span>FOOD SUPPLY PARTNER</span>
            {/* <span className="visual-index">01 / 04</span> */}
          </div>

          {/* Animated Product Area */}
          <div className="visual-art">
            {/* Decorative Elements */}
            <div className="art-glow" />
            <div className="art-ring art-ring-one" />
            <div className="art-ring art-ring-two" />
            <div className="art-block art-block-blue" />
            <div className="art-block art-block-yellow" />

            {/* Floating Product Card */}
            <motion.div
              className="art-product-card"
              animate={
                reduceMotion
                  ? { y: 0, rotate: -3 }
                  : {
                      y: [0, -9, 0],
                      rotate: [-3, -1.5, -3],
                    }
              }
              transition={{
                duration: 6,
                repeat: reduceMotion ? 0 : Infinity,
                ease: "easeInOut",
              }}
            >
              {/* Real Product Image */}
              <div className="hero-product-photo">
                <Image
                  src={featuredProduct.image}
                  alt={`Produk ${featuredProduct.name} PT. MBSA`}
                  fill
                  priority
                  sizes="(max-width: 760px) 70vw, 310px"
                  className="hero-product-image bg-white"
                />

                <span className="hero-photo-label">MBSA PRODUCT</span>
              </div>

              {/* Product Information */}
              <div className="product-card-copy">
                <span className="product-label">
                  {featuredProduct.category}
                </span>

                <strong>{featuredProduct.name}</strong>

                <span className="product-card-note">
                  Pilihan produk untuk kebutuhan bisnis Anda
                </span>
              </div>
            </motion.div>

            {/* Floating Quality Note */}
            <motion.div
              className="floating-note"
              animate={
                reduceMotion
                  ? { y: 0 }
                  : {
                      y: [0, -6, 0],
                    }
              }
              transition={{
                duration: 5,
                repeat: reduceMotion ? 0 : Infinity,
                ease: "easeInOut",
              }}
            >
              <span className="floating-note-icon">
                <CheckCircle2 size={16} />
              </span>

              <span>
                <strong>Fokus pada kualitas</strong>
                <small>Komitmen perusahaan</small>
              </span>
            </motion.div>
          </div>

          {/* Visual Footer */}
          <div className="visual-bottomline">
            <span>PT. MITRA BOGA SEJAHTERA ABADI</span>

            <span className="visual-arrow">
              <ArrowDown size={15} />
            </span>
          </div>
        </motion.div>
      </div>

      {/* Hero Footer */}
      <div className="hero-footer shell">
        <span>MITRA KEBUTUHAN PANGAN PERUSAHAAN</span>

        <a href="#tentang-kami">
          Kenali MBSA
          <ArrowDown size={14} />
        </a>
      </div>
    </section>
  );
}
