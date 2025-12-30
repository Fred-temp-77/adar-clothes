import React, { useState, useEffect } from "react";
import styles from './HeroSection.module.css'
import logo from '../../../assets/Adarlogo.png'
import w1 from '../../../assets/images/w1.png'
import w2 from '../../../assets/images/w2.png'
import w3 from '../../../assets/images/w3.png'



const HeroSection = () => {
  const slides = [
    w1,
    w2,
    w3,
  ];

  const [slideIndex, setSlideIndex] = useState(0);

  // Auto-slide every 7 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % slides.length);
    }, 7000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const plusSlides = (n) => {
    setSlideIndex((prev) => (prev + n + slides.length) % slides.length);
  };

  const currentSlide = (n) => {
    setSlideIndex(n);
  };

  return (
        <div className={styles.header}>
          <div className={styles.side1}>
              <img className={styles.logoimg} src={logo} alt="logo" />
          </div>
  
          <div className={styles.side2}>
            <div className={styles.slide}>
              <div className={styles.slideshowcontainer}>
                {slides.map((src, index) => (
                  <div
                    key={index}
                    className={`mySlides fade-in ${index === slideIndex ? "active" : "inactive"}`}
                    style={{ display: index === slideIndex ? "block" : "none" }}
                  >
                    <img src={src} className={styles.img1} alt={`slide-${index + 1}`} />
                  </div>
                ))}
  
                <button className={styles.prev} onClick={() => plusSlides(-1)}>
                  &#10094;
                </button>
                <button className={styles.next} onClick={() => plusSlides(1)}>
                  &#10095;
                </button>
              </div>
  
              <div className={styles.dots}>
                {slides.map((_, index) => (
                  <span
                    key={index}
                    className={`dot ${index === slideIndex ? "active-dot" : ""}`}
                    onClick={() => currentSlide(index)}
                  ></span>
                ))}
              </div>
            </div>
          </div>
        </div>
  )
}

export default HeroSection
        {/* <div className={styles.newsletter}>
          <p className={styles.signUp}>Sign Up for the AdarGlamor Newsletter</p>
          <form className={styles.news}>
            <input
              className={styles.input_text}
              type="text"
              placeholder="Email Address"
            />
            <input className={styles.submit_butt} type="submit" value="Submit" />
          </form>
        </div> */}