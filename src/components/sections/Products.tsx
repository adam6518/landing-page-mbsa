import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

const products = [
  {
    name: "Gurame",
    category: "Produk Olahan Ikan",
    image: "/images/products/gurame-1.png",
  },
  {
    name: "Lele",
    category: "Produk Olahan Ikan",
    image: "/images/products/lele-4.png",
  },
  {
    name: "Bawal Tawar",
    category: "Produk Olahan Ikan",
    image: "/images/products/bawaltawar-1.png",
  },
  {
    name: "Kembung",
    category: "Produk Olahan",
    image: "/images/products/kembung-1.png",
  },
  {
    name: "Bawal Putih",
    category: "Produk Olahan Ikan",
    image: "/images/products/bawalputih-2.png",
  },
  {
    name: "Patin",
    category: "Produk Olahan Ikan",
    image: "/images/products/patin-4.png",
  },
  {
    name: "Nila",
    category: "Produk Olahan Ikan",
    image: "/images/products/nila-1.png",
  },
];

const whatsappNumber = "6288808975035";

function getInquiryLink(productName: string) {
  const message = `Halo PT. MBSA, saya ingin bertanya mengenai produk ${productName}. Mohon informasi katalog dan harga produk tersebut.`;

  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export default function Products() {
  const catalogLink = getInquiryLink("katalog produk MBSA");

  return (
    <section className="content-section products-section" id="produk">
      <div className="shell">
        {/* Section Heading */}
        <div className="section-topline">
          <div className="section-heading">
            <span className="section-kicker">
              <span /> PRODUK PILIHAN
            </span>

            <h2>
              Produk Pilihan untuk
              <em> Kebutuhan Industri & Pelayanan Anda.</em>
            </h2>
          </div>

          <p className="section-side-copy">
            Mitra Boga Sejahtera Abadi menyediakan beragam produk yang mendukung
            kebutuhan pengadaan bahan pangan bisnis Anda.
          </p>
        </div>

        {/* Product Grid */}
        <div className="product-grid">
          {products.map((product, index) => (
            <article className="product-tile" key={product.name}>
              <a
                href={getInquiryLink(product.name)}
                target="_blank"
                rel="noopener noreferrer"
                className="product-image-link"
                aria-label={`Tanyakan produk ${product.name}`}
              >
                <div className="product-art">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    unoptimized
                    sizes="(max-width: 600px) 50vw, (max-width: 900px) 50vw, 33vw"
                    className="product-image bg-white"
                  />

                  <span className="product-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
              </a>

              <div className="product-info">
                <div>
                  <span className="product-category">{product.category}</span>

                  <h3>{product.name}</h3>
                </div>

                <a
                  href={getInquiryLink(product.name)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Inquiry ${product.name}`}
                  className="product-inquiry-button"
                >
                  <ArrowUpRight size={19} />
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* Catalog CTA */}
        <div className="catalog-cta">
          <div>
            <span className="note-label">
              BUTUH INFORMASI LEBIH LANJUT? HUBUNGI KAMI UNTUK INFORMASI KATALOG
              PRODUK DAN HARGA PENAWARAN.
            </span>

            <h3>Minta katalog dan penawaran produk.</h3>
          </div>

          <a
            className="button button-primary"
            href={catalogLink}
            target="_blank"
            rel="noopener noreferrer"
          >
            Minta Katalog Lengkap
            <ArrowUpRight size={17} />
          </a>
        </div>
      </div>
    </section>
  );
}
