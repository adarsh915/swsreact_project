import { useState, useRef, useEffect } from "react";
import { FaHeart, FaShoppingCart, FaChevronLeft, FaChevronRight, FaStar } from "react-icons/fa";
import { useCart } from "../context/CartContext";

const originalProducts = [
  { id: 1, name: "Floor Cleaner — Lemon", price: 499, oldPrice: 599, discount: 17, image: "/images/1770441124_6986c9a405d6c.webp", rating: 5, reviews: 0, inStock: true },
  { id: 2, name: "Floor Cleaner — Rose", price: 499, oldPrice: 599, discount: 17, image: "/images/1770441124_6986c9a405d6c.webp", rating: 5, reviews: 0, inStock: true },
  { id: 3, name: "Dish Wash — Orange", price: 499, oldPrice: 599, discount: 17, image: "/images/1770441124_6986c9a405d6c.webp", rating: 5, reviews: 0, inStock: true },
  { id: 4, name: "Hand Wash — Fresh", price: 349, oldPrice: 449, discount: 17, image: "/images/1770441124_6986c9a405d6c.webp", rating: 5, reviews: 0, inStock: true },
  { id: 5, name: "Liquid Detergent", price: 599, oldPrice: 699, discount: 17, image: "/images/1770441124_6986c9a405d6c.webp", rating: 5, reviews: 0, inStock: true },
  { id: 6, name: "Surface Cleaner", price: 299, oldPrice: 399, discount: 17, image: "/images/1770441124_6986c9a405d6c.webp", rating: 5, reviews: 0, inStock: true },
];

const visibleCards = 3;
const cardWidth = 300;
const gap = 20;

// ✅ Clone first 3 cards and append at end for seamless loop
const products = [
  ...originalProducts,
  ...originalProducts.slice(0, visibleCards).map((p) => ({ ...p, id: p.id + 100 })),
];

const ProductCard = ({ product }) => {
  const [hovered, setHovered] = useState(false);
  const { addToCart, toggleWishlist, isWishlisted } = useCart();

  return (
    <div
      style={{
        ...styles.card,
        boxShadow: hovered ? "0 8px 24px rgba(0,0,0,0.12)" : "0 2px 8px rgba(0,0,0,0.06)",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div style={styles.badges}>
        <span style={styles.discountBadge}>-{product.discount}%</span>
        <span style={styles.stockBadge}>In Stock</span>
      </div>

      <div style={{ ...styles.hoverIcons, opacity: hovered ? 1 : 0, transition: "opacity 0.3s ease" }}>
        <button
          style={{
            ...styles.iconBtn,
            background: isWishlisted(product.id) ? "#ff4444" : "#fff",
            color: isWishlisted(product.id) ? "#fff" : "#333",
          }}
          onClick={() => toggleWishlist(product)}
        >
          <FaHeart size={14} />
        </button>
        <button style={{ ...styles.iconBtn, marginTop: "8px" }} onClick={() => addToCart(product)}>
          <FaShoppingCart size={14} />
        </button>
      </div>

      <div style={styles.imgWrap}>
        <img
          src={product.image}
          alt={product.name}
          style={{
            ...styles.img,
            transform: hovered ? "scale(1.05)" : "scale(1)",
            transition: "transform 0.3s ease",
          }}
        />
      </div>

      <div style={styles.info}>
        <h3 style={styles.name}>{product.name}</h3>
        <div style={styles.priceRow}>
          <span style={styles.price}>₹{product.price}.00</span>
          <span style={styles.oldPrice}>₹{product.oldPrice}.00</span>
        </div>
        <div style={styles.ratingRow}>
          {[...Array(5)].map((_, i) => (
            <FaStar key={i} size={13} color={i < product.rating ? "#f5a623" : "#ddd"} />
          ))}
          <span style={styles.reviews}>({product.reviews} Reviews)</span>
        </div>
      </div>
    </div>
  );
};

const FeaturedProducts = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(true);
  const sliderRef = useRef(null);
  const maxReal = originalProducts.length - visibleCards;

  const goToIndex = (index, animate = true) => {
    setIsTransitioning(animate);
    setCurrentIndex(index);
  };

  const prev = () => {
    if (currentIndex <= 0) {
      // Jump to cloned end without animation, then animate back
      goToIndex(originalProducts.length, false);
      setTimeout(() => goToIndex(originalProducts.length - 1, true), 20);
    } else {
      goToIndex(currentIndex - 1, true);
    }
  };

  const next = () => {
    goToIndex(currentIndex + 1, true);
    // When we reach the cloned cards reset silently
    if (currentIndex >= originalProducts.length - 1) {
      setTimeout(() => goToIndex(0, false), 500);
    }
  };

  // ✅ Auto slide
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => {
        const next = prev + 1;
        if (next >= originalProducts.length) {
          // After showing clones, silently reset
          setTimeout(() => {
            setIsTransitioning(false);
            setCurrentIndex(0);
          }, 500);
        }
        setIsTransitioning(true);
        return next;
      });
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section style={styles.section}>
      {/* Header */}
      <div style={styles.header}>
        <div>
          <p style={styles.headerSubtitle}>Featured Products</p>
          <h2 style={styles.headerTitle}>Our Featured Products</h2>
        </div>
        <div style={styles.navBtns}>
          <button style={styles.navBtn} onClick={prev}>
            <FaChevronLeft />
          </button>
          <button style={{ ...styles.navBtn, background: "#8b7355", color: "#fff" }} onClick={next}>
            <FaChevronRight />
          </button>
        </div>
      </div>

      {/* Content */}
      <div style={styles.content}>
        {/* Left Banner */}
        <div style={styles.leftBanner}>
          <div style={styles.bannerOverlay} />
          <img src="/images/banner.png" alt="banner" style={styles.bannerImg} />
          <div style={styles.bannerText}>
            <p style={styles.bannerSubtitle}>Cleaning Items</p>
            <h3 style={styles.bannerTitle}>Gen-1 Eco</h3>
            <button style={styles.bannerBtn}>Shop Now ↗</button>
          </div>
        </div>

        {/* Right Slider */}
        <div style={styles.sliderWrapper}>
          <div
            ref={sliderRef}
            style={{
              ...styles.sliderTrack,
              transform: `translateX(-${currentIndex * (cardWidth + gap)}px)`,
              transition: isTransitioning ? "transform 0.5s ease" : "none",
            }}
          >
            {products.map((product, index) => (
              <div key={`${product.id}-${index}`} style={{ minWidth: `${cardWidth}px` }}>
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const styles = {
  section: {
    padding: "60px 40px",
    background: "#fff",
    maxWidth: "1400px",
    margin: "0 auto",
    overflow: "hidden",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-end",
    marginBottom: "30px",
  },
  headerSubtitle: {
    color: "#8b7355",
    fontWeight: "600",
    fontSize: "14px",
    marginBottom: "6px",
    letterSpacing: "1px",
  },
  headerTitle: {
    fontSize: "clamp(24px, 3vw, 36px)",
    fontWeight: "700",
    color: "#111",
    margin: 0,
  },
  navBtns: {
    display: "flex",
    gap: "10px",
    alignItems: "center",
  },
  navBtn: {
    width: "40px",
    height: "40px",
    border: "1px solid #ddd",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "14px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "#fff",
    color: "#333",
    transition: "all 0.2s",
  },
  content: {
    display: "flex",
    gap: "20px",
    alignItems: "stretch",
  },
  leftBanner: {
    position: "relative",
    width: "340px",
    minWidth: "280px",
    borderRadius: "16px",
    overflow: "hidden",
    flexShrink: 0,
  },
  bannerOverlay: {
    position: "absolute",
    inset: 0,
    background: "linear-gradient(to top, rgba(0,0,0,0.85) 35%, transparent 70%)",
    zIndex: 1,
  },
  bannerImg: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    minHeight: "480px",
    display: "block",
  },
  bannerText: {
    position: "absolute",
    bottom: "30px",
    left: "25px",
    zIndex: 2,
    color: "#fff",
  },
  bannerSubtitle: {
    fontSize: "14px",
    color: "rgba(255,255,255,0.8)",
    margin: "0 0 4px 0",
  },
  bannerTitle: {
    fontSize: "28px",
    fontWeight: "800",
    margin: "0 0 16px 0",
  },
  bannerBtn: {
    background: "#8b7355",
    color: "#fff",
    border: "none",
    padding: "12px 24px",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "600",
    fontSize: "14px",
  },
  sliderWrapper: {
    flex: 1,
    overflow: "hidden",
  },
  sliderTrack: {
    display: "flex",
    gap: "20px",
    willChange: "transform",
  },
  card: {
    position: "relative",
    background: "#f8f8f8",
    borderRadius: "12px",
    padding: "15px",
    cursor: "pointer",
    transition: "box-shadow 0.3s ease",
    height: "100%",
  },
  badges: {
    display: "flex",
    flexDirection: "column",
    gap: "5px",
    position: "absolute",
    top: "12px",
    left: "12px",
    zIndex: 2,
  },
  discountBadge: {
    background: "#2196f3",
    color: "#fff",
    padding: "3px 10px",
    borderRadius: "20px",
    fontSize: "12px",
    fontWeight: "700",
  },
  stockBadge: {
    background: "#2196f3",
    color: "#fff",
    padding: "3px 10px",
    borderRadius: "20px",
    fontSize: "12px",
    fontWeight: "600",
  },
  hoverIcons: {
    position: "absolute",
    top: "12px",
    right: "12px",
    zIndex: 3,
    display: "flex",
    flexDirection: "column",
  },
  iconBtn: {
    width: "34px",
    height: "34px",
    borderRadius: "50%",
    border: "none",
    background: "#fff",
    color: "#333",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
  },
  imgWrap: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "200px",
    overflow: "hidden",
  },
  img: {
    maxHeight: "180px",
    objectFit: "contain",
  },
  info: {
    padding: "10px 0 0",
  },
  name: {
    fontSize: "15px",
    fontWeight: "600",
    color: "#111",
    marginBottom: "8px",
  },
  priceRow: {
    display: "flex",
    gap: "10px",
    alignItems: "center",
    marginBottom: "6px",
  },
  price: {
    fontSize: "16px",
    fontWeight: "700",
    color: "#111",
  },
  oldPrice: {
    fontSize: "14px",
    color: "#999",
    textDecoration: "line-through",
  },
  ratingRow: {
    display: "flex",
    alignItems: "center",
    gap: "3px",
  },
  reviews: {
    fontSize: "12px",
    color: "#999",
    marginLeft: "5px",
  },
};

export default FeaturedProducts;