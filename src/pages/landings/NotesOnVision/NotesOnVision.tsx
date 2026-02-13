import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import "./NotesOnVision.css";

gsap.registerPlugin(ScrollTrigger);

/* ── Image data ── */
const HERO_IMAGES = [
    "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
    "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800&q=80",
    "https://images.unsplash.com/photo-1682687220742-aba13b6e50ba?w=800&q=80",
    "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800&q=80",
    "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=800&q=80",
    "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&q=80",
];

const GALLERY_IMAGES = [
    { src: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=600&q=80", title: "Golden Hour", category: "Landscape" },
    { src: "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?w=600&q=80", title: "Silent Peaks", category: "Mountain" },
    { src: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=600&q=80", title: "Ocean Drift", category: "Seascape" },
    { src: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&q=80", title: "Tide Lines", category: "Coastal" },
    { src: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=600&q=80", title: "Starlit Range", category: "Night" },
    { src: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=600&q=80", title: "Valley Light", category: "Landscape" },
    { src: "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=600&q=80", title: "Forest Hymn", category: "Nature" },
    { src: "https://images.unsplash.com/photo-1433086966358-54859d0ed716?w=600&q=80", title: "Cascade", category: "Water" },
];

const CATEGORIES = [
    { name: "Notes on Vision", count: 24 },
    { name: "Florence", count: 18 },
    { name: "Monochrome", count: 31 },
    { name: "Portraits", count: 12 },
    { name: "Landscapes", count: 42 },
    { name: "Architecture", count: 15 },
];

const NotesOnVision = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const heroTextRef = useRef<HTMLDivElement>(null);
    const heroImagesRef = useRef<HTMLDivElement>(null);
    const galleryRef = useRef<HTMLDivElement>(null);
    const sliderRef = useRef<HTMLDivElement>(null);
    const sliderTrackRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const lenis = new Lenis({
            duration: 1.2,
            easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        });

        function raf(time: number) {
            lenis.raf(time);
            requestAnimationFrame(raf);
        }
        requestAnimationFrame(raf);

        // Sync Lenis with GSAP ScrollTrigger
        lenis.on("scroll", ScrollTrigger.update);
        gsap.ticker.add((time) => {
            lenis.raf(time * 1000);
        });
        gsap.ticker.lagSmoothing(0);

        return () => {
            lenis.destroy();
            gsap.ticker.remove(() => { });
        };
    }, []);

    useEffect(() => {
        const ctx = gsap.context(() => {
            /* ── Hero text reveal — staggered Y-axis slide up ── */
            const heroLines = heroTextRef.current?.querySelectorAll(".nov-hero__line-inner");
            if (heroLines) {
                gsap.fromTo(
                    heroLines,
                    { yPercent: 120 },
                    {
                        yPercent: 0,
                        duration: 1.2,
                        ease: "expo.out",
                        stagger: 0.08,
                        delay: 0.1,
                    }
                );
            }

            /* ── Hero metadata reveal ── */
            const metaEl = containerRef.current?.querySelector(".nov-hero__meta");
            if (metaEl) {
                gsap.fromTo(metaEl, { opacity: 0, y: 20 }, {
                    opacity: 1, y: 0, duration: 1, ease: "power2.out", delay: 0.8,
                });
            }

            /* ── Hero image — rapid stack shuffle ── */
            const heroCards = heroImagesRef.current?.querySelectorAll(".nov-hero__card");
            if (heroCards) {
                // Rapid shuffle entrance
                heroCards.forEach((card, i) => {
                    const randomRotate = (Math.random() - 0.5) * 12;
                    gsap.fromTo(
                        card,
                        { y: 300, opacity: 0, rotate: randomRotate, scale: 0.85 },
                        {
                            y: 0,
                            opacity: 1,
                            rotate: (i - 1) * -2.5,
                            scale: 1,
                            duration: 1.2,
                            ease: "expo.out",
                            delay: 0.15 + i * 0.08,
                        }
                    );
                });

                // Vertical-opposite parallax: images move up strongly
                heroCards.forEach((card, i) => {
                    gsap.to(card, {
                        y: -250 + i * 60,
                        scrollTrigger: {
                            trigger: heroImagesRef.current,
                            start: "top bottom",
                            end: "bottom top",
                            scrub: 0.8,
                        },
                    });
                });
            }

            // Vertical-opposite parallax: text drifts down
            if (heroTextRef.current) {
                gsap.to(heroTextRef.current, {
                    y: 200,
                    scrollTrigger: {
                        trigger: ".nov-hero",
                        start: "top top",
                        end: "bottom top",
                        scrub: 0.8,
                    },
                });
            }

            /* ── Gallery text reveals ── */
            const revealTexts = containerRef.current?.querySelectorAll(".nov-reveal");
            revealTexts?.forEach((el) => {
                const inner = el.querySelector(".nov-reveal__inner");
                if (inner) {
                    gsap.fromTo(
                        inner,
                        { yPercent: 100 },
                        {
                            yPercent: 0,
                            duration: 1,
                            ease: "power3.out",
                            scrollTrigger: {
                                trigger: el,
                                start: "top 85%",
                                toggleActions: "play none none none",
                            },
                        }
                    );
                }
            });

            /* ── Gallery parallax images ── */
            const parallaxImages = containerRef.current?.querySelectorAll(".nov-gallery__img");
            parallaxImages?.forEach((img) => {
                gsap.fromTo(
                    img,
                    { yPercent: -8 },
                    {
                        yPercent: 8,
                        ease: "none",
                        scrollTrigger: {
                            trigger: img.parentElement,
                            start: "top bottom",
                            end: "bottom top",
                            scrub: 1,
                        },
                    }
                );
            });

            /* ── Horizontal slider ── */
            if (sliderRef.current && sliderTrackRef.current) {
                const totalWidth = sliderTrackRef.current.scrollWidth - window.innerWidth;
                gsap.to(sliderTrackRef.current, {
                    x: -totalWidth,
                    ease: "none",
                    scrollTrigger: {
                        trigger: sliderRef.current,
                        start: "top top",
                        end: () => `+=${totalWidth}`,
                        scrub: 1,
                        pin: true,
                        anticipatePin: 1,
                    },
                });
            }

            /* ── Gallery items stagger in ── */
            const galleryItems = galleryRef.current?.querySelectorAll(".nov-gallery__item");
            galleryItems?.forEach((item) => {
                gsap.fromTo(
                    item,
                    { y: 60, opacity: 0 },
                    {
                        y: 0,
                        opacity: 1,
                        duration: 0.9,
                        ease: "power2.out",
                        scrollTrigger: {
                            trigger: item,
                            start: "top 90%",
                            toggleActions: "play none none none",
                        },
                    }
                );
            });
        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <div className="nov" ref={containerRef}>
            {/* ── Fixed HUD ── */}
            <nav className="nov-hud">
                <a href="#" className="nov-hud__item nov-hud__item--tl">
                    FRANCESCO GIOIA
                </a>
                <div className="nov-hud__item nov-hud__item--tr">
                    <a href="#" className="nov-hud__link">Instagram</a>
                    <a href="#work" className="nov-hud__link">Gallery</a>
                    <a href="#contact" className="nov-hud__link">Contact</a>
                </div>
                <div className="nov-hud__item nov-hud__item--bl">
                    <span>FRANCESCO GIOIA</span>
                </div>
                <div className="nov-hud__item nov-hud__item--br">
                    <span>©2021</span>
                </div>
            </nav>

            {/* ── Hero Section — text behind images ── */}
            <section className="nov-hero">
                {/* Background text layer — sits behind images */}
                <div className="nov-hero__text" ref={heroTextRef}>
                    <div className="nov-hero__line">
                        <span className="nov-hero__line-inner nov-hero__line--thin">
                            HELLO, I'M
                        </span>
                    </div>
                    <div className="nov-hero__line">
                        <span className="nov-hero__line-inner nov-hero__line--bold">
                            FRANCESCO
                        </span>
                    </div>
                    <div className="nov-hero__line">
                        <span className="nov-hero__line-inner nov-hero__line--bold">
                            GIOIA
                        </span>
                    </div>
                </div>

                {/* Image stack layer — sits in front of text */}
                <div className="nov-hero__images" ref={heroImagesRef}>
                    {HERO_IMAGES.map((src, i) => (
                        <div
                            key={i}
                            className="nov-hero__card"
                            style={{ zIndex: HERO_IMAGES.length - i }}
                        >
                            <img src={src} alt={`Hero photograph ${i + 1}`} loading="eager" />
                        </div>
                    ))}
                </div>

                {/* Bottom center metadata */}
                <p className="nov-hero__meta">
                    A STREET PHOTOGRAPHER BASED IN LONDON
                </p>
            </section>

            {/* ── Statement Section ── */}
            <section className="nov-statement">
                <div className="nov-reveal">
                    <h2 className="nov-reveal__inner nov-statement__heading">
                        Every frame is a conversation between the photographer and the
                        world — a quiet negotiation of light, time, and intention.
                    </h2>
                </div>
            </section>

            {/* ── Gallery Section ── */}
            <section className="nov-gallery" id="work" ref={galleryRef}>
                <div className="nov-gallery__header">
                    <div className="nov-reveal">
                        <span className="nov-reveal__inner nov-gallery__label">SELECTED WORKS</span>
                    </div>
                    <div className="nov-reveal">
                        <h2 className="nov-reveal__inner nov-gallery__title">Portfolio</h2>
                    </div>
                </div>

                <div className="nov-gallery__grid">
                    {GALLERY_IMAGES.map((img, i) => (
                        <div key={i} className="nov-gallery__item">
                            <div className="nov-gallery__img-wrapper">
                                <img
                                    src={img.src}
                                    alt={img.title}
                                    className="nov-gallery__img"
                                    loading="lazy"
                                />
                                <div className="nov-gallery__img-overlay" />
                            </div>
                            <div className="nov-gallery__meta">
                                <span className="nov-gallery__meta-title">{img.title}</span>
                                <span className="nov-gallery__meta-cat">{img.category}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* ── Horizontal Slider Section ── */}
            <section className="nov-slider" ref={sliderRef}>
                <div className="nov-slider__track" ref={sliderTrackRef}>
                    {CATEGORIES.map((cat, i) => (
                        <a key={i} href="#" className="nov-slider__card">
                            <span className="nov-slider__card-index">
                                {String(i + 1).padStart(2, "0")}
                            </span>
                            <h3 className="nov-slider__card-name">{cat.name}</h3>
                            <span className="nov-slider__card-count">{cat.count} Photos</span>
                            <span className="nov-slider__card-arrow">→</span>
                        </a>
                    ))}
                </div>
            </section>

            {/* ── Footer / Contact ── */}
            <footer className="nov-footer" id="contact">
                <div className="nov-reveal">
                    <h2 className="nov-reveal__inner nov-footer__heading">
                        LET'S CREATE
                    </h2>
                </div>
                <div className="nov-reveal">
                    <h2 className="nov-reveal__inner nov-footer__heading nov-footer__heading--outline">
                        TOGETHER
                    </h2>
                </div>
                <div className="nov-footer__bottom">
                    <a href="mailto:hello@notesonvision.com" className="nov-footer__email">
                        hello@notesonvision.com
                    </a>
                    <div className="nov-footer__socials">
                        <a href="#" className="nov-hud__link">Instagram</a>
                        <a href="#" className="nov-hud__link">Behance</a>
                        <a href="#" className="nov-hud__link">Twitter</a>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default NotesOnVision;
