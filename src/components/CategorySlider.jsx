import { useState, useEffect, useRef } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

const categories = [
  { id: 1, name: "Deep Cleaning", count: 1, image: "/images/1770121343_ddd.webp" },
  { id: 2, name: "Home Cleaning", count: 2, image: "/images/1770121343_ddd.webp" },
  { id: 3, name: "Kitchen Cleaning", count: 1, image: "/images/1770121343_ddd.webp" },
  { id: 4, name: "Office Cleaning", count: 0, image: "/images/1770121343_ddd.webp" },
  { id: 5, name: "Sofa & Carpet Cleaning", count: 0, image: "/images/1770121343_ddd.webp" },
  { id: 6, name: "Bathroom Cleaning", count: 0, image: "/images/1770121343_ddd.webp" },
  { id: 7, name: "Floor Cleaning", count: 3, image: "/images/1770121343_ddd.webp" },
  { id: 8, name: "Window Cleaning", count: 2, image: "/images/1770121343_ddd.webp" },
];

const CARD_WIDTH = 180;
const GAP = 24;
const VISIBLE = 6;

const extendedCategories = [
  ...categories,
  ...categories.slice(0, VISIBLE).map((c) => ({ ...c, id: c.id + 100 })),
];

const CategorySlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(true);
  const [hoveredId, setHoveredId] = useState(null);
  const intervalRef = useRef(null);

  const startAutoPlay = () => {
    intervalRef.current = setInterval(() => {
      setCurrentIndex((prev) => {
        const next = prev + 1;
        if (next >= categories.length) {
          setTimeout(() => {
            setIsTransitioning(false);
            setCurrentIndex(0);
          }, 500);
        }
        setIsTransitioning(true);
        return next;
      });
    }, 2500);
  };

  const stopAutoPlay = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
  };

  useEffect(() => {
    startAutoPlay();
    return () => stopAutoPlay();
  }, []);

  const prev = () => {
    stopAutoPlay();
    if (currentIndex <= 0) {
      setIsTransitioning(false);
      setCurrentIndex(categories.length);
      setTimeout(() => {
        setIsTransitioning(true);
        setCurrentIndex(categories.length - 1);
      }, 20);
    } else {
      setIsTransitioning(true);
      setCurrentIndex((prev) => prev - 1);
    }
    startAutoPlay();
  };

  const next = () => {
    stopAutoPlay();
    setIsTransitioning(true);
    setCurrentIndex((prev) => {
      const next = prev + 1;
      if (next >= categories.length) {
        setTimeout(() => {
          setIsTransitioning(false);
          setCurrentIndex(0);
        }, 500);
      }
      return next;
    });
    startAutoPlay();
  };

  return (
    <section style={styles.section}>

      {/* ✅ Background Image */}
      <img src="/images/533c585c67eb1c9e1939a8ee0c471b1b.gif" alt="bg" style={styles.bgImg} />

      {/* Dark overlay */}
      <div style={styles.overlay} />

      {/* Prev Button */}
      <button style={{ ...styles.arrowBtn, left: "20px" }} onClick={prev}>
        <FaChevronLeft size={14} />
      </button>

      {/* Slider */}
      <div style={styles.sliderWrapper}>
        <div
          style={{
            ...styles.sliderTrack,
            transform: `translateX(-${currentIndex * (CARD_WIDTH + GAP)}px)`,
            transition: isTransitioning ? "transform 0.5s ease" : "none",
          }}
        >
          {extendedCategories.map((cat, index) => (
            <div
              key={`${cat.id}-${index}`}
              style={styles.card}
              onMouseEnter={() => setHoveredId(cat.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              {/* Circle Image */}
              <div
                style={{
                  ...styles.circle,
                  border: hoveredId === cat.id
                    ? "3px solid #fff"
                    : "3px solid rgba(255,255,255,0.5)",
                  transform: hoveredId === cat.id ? "scale(1.05)" : "scale(1)",
                  transition: "all 0.3s ease",
                }}
              >
                <img src={cat.image} alt={cat.name} style={styles.img} />
              </div>

              {/* Name */}
              <p style={{
                ...styles.name,
                color: hoveredId === cat.id ? "#fff" : "rgba(255,255,255,0.85)",
                fontWeight: hoveredId === cat.id ? "700" : "500",
              }}>
                {cat.name} ({cat.count})
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Next Button */}
      <button style={{ ...styles.arrowBtn, right: "20px", background: "#8b7355" }} onClick={next}>
        <FaChevronRight size={14} />
      </button>

      {/* Responsive */}
      <style>{`
        @media (max-width: 1024px) {
          .cat-wrapper { margin: 0 50px !important; }
        }
        @media (max-width: 768px) {
          .cat-section { padding: 40px 15px !important; }
        }
      `}</style>
    </section>
  );
};

const styles = {
  section: {
    position: "relative",
    background: "#1a4d1a",
    padding: "60px 80px",
    display: "flex",
    alignItems: "center",
    overflow: "hidden",
    minHeight: "300px",
  },

  // ✅ Background Image
  bgImg: {
    position: "absolute",
    inset: 0,
    width: "100%",
    height: "100%",
    objectFit: "cover",
    zIndex: 0,
    opacity: 0.35, // 👈 change this to adjust brightness
  },

  // Dark overlay
  overlay: {
    position: "absolute",
    inset: 0,
    background: "rgba(10, 40, 10, 0.55)",
    zIndex: 1,
  },

  // Arrows
 arrowBtn: {
  position: "absolute",
  zIndex: 10,
  width: "40px",
  height: "40px",
  borderRadius: "0",              // reset default
  borderTopLeftRadius: "15px",    // left top
  borderBottomRightRadius: "15px",// right bottom
  border: "none",
  background: "#fff",
  color: "#333",
  cursor: "pointer",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
  flexShrink: 0,
},

  // Slider
  sliderWrapper: {
    flex: 1,
    overflow: "hidden",
    margin: "0 60px",
    position: "relative",
    zIndex: 2,
  },
  sliderTrack: {
    display: "flex",
    gap: `${GAP}px`,
    willChange: "transform",
  },

  // Card
  card: {
    minWidth: `${CARD_WIDTH}px`,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    cursor: "pointer",
    gap: "14px",
  },

  // Circle
  circle: {
    width: "150px",
    height: "150px",
    borderRadius: "50%",
    overflow: "hidden",
    flexShrink: 0,
  },
  img: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
  },

  // Name
  name: {
    fontSize: "14px",
    textAlign: "center",
    margin: 0,
    lineHeight: "1.4",
  },
};

export default CategorySlider;

