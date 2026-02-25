import { useState, useEffect } from "react";
import { FaArrowUp } from "react-icons/fa";


// ✅ Add your own images here


const slides = [
  {
    id: 1,
    subtitle: "Sunrise Industries",
    title: "Deep Clean\nDetergent",
    description: "Advanced formula removes odors and stains effectively, leaving clothes fresh, soft, and bright after every wash.",
    image: "/images/product1.png",   // ✅ public folder path
    thumb: "/images/thumb1.png",
  },
  {
    id: 2,
    subtitle: "Gen-1 Eco",
    title: "Organic\nHand Wash",
    description: "Natural ingredients that keep your hands clean, soft, and germ-free all day long.",
    image: "/images/product2.png",
    thumb: "/images/thumb2.png",
  },
  {
    id: 3,
    subtitle: "Gen-1 Eco",
    title: "Eco Friendly\nCleaner",
    description: "Biodegradable formula that cleans effectively while protecting the environment.",
    image: "/images/product3.png",
    thumb: "/images/thumb3.png",
  },
];

const HeroSlider = () => {
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      goToNext();
    }, 3000);
    return () => clearInterval(timer);
  }, [current]);

  const goTo = (index) => {
    if (animating) return;
    setAnimating(true);
    setCurrent(index);
    setTimeout(() => setAnimating(false), 500);
  };

  const goToNext = () => {
    goTo((current + 1) % slides.length);
  };

  const slide = slides[current];

  return (
    <div style={styles.hero}>

      {/* ✅ Background GIF */}
     <img src="/images/533c585c67eb1c9e1939a8ee0c471b1b.gif" alt="background" style={styles.bgGif} />

      {/* Dark overlay on top of GIF */}
      <div style={styles.overlay} />

      {/* Left Content */}
      <div style={{ ...styles.content, opacity: animating ? 0 : 1, transition: "opacity 0.5s ease" }}>
        <p style={styles.subtitle}>{slide.subtitle}</p>
        <h1 style={styles.title}>
          {slide.title.split("\n").map((line, i) => (
            <span key={i}>{line}<br /></span>
          ))}
        </h1>
        <p style={styles.description}>{slide.description}</p>
        <button style={styles.btn}>Shop Now &nbsp;↗</button>
      </div>

      {/* Center Product Image */}
      <div style={styles.imageWrap}>
        <div style={styles.circle} />
        <img
          src={slide.image}
          alt={slide.title}
          style={{
            ...styles.productImg,
            opacity: animating ? 0 : 1,
            transform: animating ? "scale(0.95)" : "scale(1)",
            transition: "all 0.5s ease",
          }}
        />
      </div>

      {/* Right Thumbnails */}
      <div style={styles.thumbs}>
        {slides.map((s, i) => (
          <div
            key={s.id}
            onClick={() => goTo(i)}
            style={{
              ...styles.thumb,
              border: i === current ? "2px solid #fff" : "2px solid transparent",
              opacity: i === current ? 1 : 0.6,
            }}
          >
            <img src={s.thumb} alt="" style={styles.thumbImg} />
          </div>
        ))}
      </div>

      {/* Scroll to top */}
      <button style={styles.scrollTop} onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
        <FaArrowUp />
      </button>

      {/* Dots */}
      <div style={styles.dots}>
        {slides.map((_, i) => (
          <div
            key={i}
            onClick={() => goTo(i)}
            style={{
              ...styles.dot,
              background: i === current ? "#fff" : "rgba(255,255,255,0.4)",
              width: i === current ? "24px" : "8px",
            }}
          />
        ))}
      </div>
    </div>
  );
};

const styles = {
  hero: {
    position: "relative",
    background: "#1a4d1a", // fallback color if gif loads slow
    minHeight: "90vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "60px 40px 60px 80px",
    overflow: "hidden",
    color: "#fff",
  },

  // ✅ Background GIF
  bgGif: {
    position: "absolute",
    inset: 0,
    width: "100%",
    height: "100%",
    objectFit: "cover",
    zIndex: 0,
  },

  // Dark overlay so text is readable
  overlay: {
    position: "absolute",
    inset: 0,
    background: "rgba(10, 40, 10, 0.65)",
    zIndex: 1,
  },

  // Left Content
  content: {
    flex: 1,
    maxWidth: "420px",
    zIndex: 2,
    position: "relative",
  },
  subtitle: {
    fontSize: "16px",
    fontWeight: "600",
    marginBottom: "10px",
    color: "#cce8cc",
    letterSpacing: "1px",
  },
  title: {
    fontSize: "clamp(36px, 5vw, 64px)",
    fontWeight: "800",
    lineHeight: "1.1",
    marginBottom: "20px",
    color: "#fff",
  },
  description: {
    fontSize: "15px",
    lineHeight: "1.7",
    color: "rgba(255,255,255,0.75)",
    marginBottom: "35px",
    maxWidth: "380px",
  },
  btn: {
    background: "transparent",
    color: "#fff",
    border: "2px solid #fff",
    padding: "14px 32px",
    fontSize: "15px",
    fontWeight: "600",
    cursor: "pointer",
    borderRadius: "4px",
    letterSpacing: "0.5px",
  },

  // Center Image
  imageWrap: {
    position: "relative",
    flex: 1,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 2,
  },
  circle: {
    position: "absolute",
    width: "420px",
    height: "420px",
    borderRadius: "50%",
    border: "1px solid rgba(255,255,255,0.2)",
  },
  productImg: {
    width: "320px",
    maxWidth: "100%",
    objectFit: "contain",
    position: "relative",
    zIndex: 3,
    filter: "drop-shadow(0 20px 40px rgba(0,0,0,0.4))",
  },

  // Right Thumbs
  thumbs: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
    zIndex: 2,
    position: "relative",
  },
  thumb: {
    width: "60px",
    height: "60px",
    borderRadius: "50%",
    overflow: "hidden",
    cursor: "pointer",
    transition: "all 0.3s ease",
  },
  thumbImg: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
  },

  // Scroll Top
  scrollTop: {
    position: "absolute",
    bottom: "30px",
    right: "30px",
    background: "#fff",
    color: "#1a4d1a",
    border: "none",
    borderRadius: "50%",
    width: "44px",
    height: "44px",
    cursor: "pointer",
    fontSize: "16px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
    zIndex: 10,
  },

  // Dots
  dots: {
    position: "absolute",
    bottom: "30px",
    left: "50%",
    transform: "translateX(-50%)",
    display: "flex",
    gap: "8px",
    alignItems: "center",
    zIndex: 10,
  },
  dot: {
    height: "8px",
    borderRadius: "4px",
    cursor: "pointer",
    transition: "all 0.3s ease",
  },
};

export default HeroSlider;
