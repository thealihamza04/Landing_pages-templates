import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import "./PulseAndPower.css";

gsap.registerPlugin(ScrollTrigger);

/* ── Image placeholders ── */
const HERO_IMAGES = [
    "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80",
    "https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=800&q=80",
];

const PROGRAM_IMAGES = [
    "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&q=80",
    "https://images.unsplash.com/photo-1517963879433-6ad2b056d712?w=800&q=80",
];

const MISSION_BG =
    "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=1400&q=80";

const TRAINER_IMAGES = [
    "https://images.unsplash.com/photo-1594381898411-846e7d193883?w=600&q=80",
    "https://images.unsplash.com/photo-1550345332-09e3ac987658?w=600&q=80",
    "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=600&q=80",
];

const SOCIAL_IMAGES = [
    "https://images.unsplash.com/photo-1517963879433-6ad2b056d712?w=400&q=80",
    "https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=400&q=80",
    "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=400&q=80",
    "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&q=80",
    "https://images.unsplash.com/photo-1517963879433-6ad2b056d712?w=400&q=80",
    "https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=400&q=80",
    "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=400&q=80",
    "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&q=80",
];

const TRAINERS = [
    {
        name: "Asta Dauksaite",
        role: "Personal trainer specializing in general physical training.",
        img: TRAINER_IMAGES[0],
    },
    {
        name: "Diana Zagainova",
        role: "Functional fitness and group workout specialist.",
        img: TRAINER_IMAGES[1],
    },
    {
        name: "Monika Elenska",
        role: "Strength & conditioning coach for all levels.",
        img: TRAINER_IMAGES[2],
    },
];

const ACCORDION_ITEMS = [
    {
        label: "OUR EXPERIENCE",
        content:
            "Experts with decades of experience in professional athletics, coaching, and sports science. We bring world-class knowledge to every session.",
    },
    {
        label: "DEDICATED TO OUR MISSION",
        content:
            "Plan a unique workout program based on your ability, goals, and lifestyle. We're committed to helping you become the strongest version of yourself.",
    },
    {
        label: "FOR BEGINNERS AND PROFESSIONALS",
        content:
            "Whether you're stepping into a gym for the first time or training for competition, our programs adapt to meet you where you are.",
    },
];

const HERO_WORDS = ["FASTER", "STRONGER", "HIGHER"];

const PulseAndPower = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const heroRef = useRef<HTMLElement>(null);
    const heroWordsRef = useRef<HTMLDivElement>(null);
    const heroMediaRef = useRef<HTMLDivElement>(null);
    const programsRef = useRef<HTMLElement>(null);
    const trainersRef = useRef<HTMLElement>(null);
    const [openAccordion, setOpenAccordion] = useState<number | null>(null);

    /* ── Lenis smooth scroll ── */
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

    /* ── GSAP animations ── */
    useEffect(() => {
        const ctx = gsap.context(() => {
            /* Hero word reveal — staggered slide up */
            const words =
                heroWordsRef.current?.querySelectorAll(".pp-hero__word");
            if (words) {
                gsap.fromTo(
                    words,
                    { yPercent: 120 },
                    {
                        yPercent: 0,
                        duration: 1.4,
                        ease: "expo.out",
                        stagger: 0.1,
                        delay: 0.2,
                    }
                );
            }

            /* Hero script text */
            const script = containerRef.current?.querySelector(
                ".pp-hero__script"
            );
            if (script) {
                gsap.fromTo(
                    script,
                    { opacity: 0, y: 30, rotate: -10 },
                    {
                        opacity: 1,
                        y: 0,
                        rotate: -5,
                        duration: 1.2,
                        ease: "power3.out",
                        delay: 0.8,
                    }
                );
            }

            /* Hero media cards entrance */
            const mediaCards =
                heroMediaRef.current?.querySelectorAll(".pp-hero__img-card");
            if (mediaCards) {
                mediaCards.forEach((card, i) => {
                    gsap.fromTo(
                        card,
                        { y: 200, opacity: 0, scale: 0.88 },
                        {
                            y: 0,
                            opacity: 1,
                            scale: 1,
                            duration: 1.3,
                            ease: "expo.out",
                            delay: 0.4 + i * 0.15,
                        }
                    );
                });

                /* Media parallax — smooth start from rest position */
                mediaCards.forEach((card, i) => {
                    gsap.fromTo(
                        card,
                        { y: 0 },
                        {
                            y: -100 + i * 50,
                            ease: "none",
                            scrollTrigger: {
                                trigger: heroRef.current,
                                start: "5% top",
                                end: "bottom top",
                                scrub: 1.2,
                            },
                        }
                    );
                });
            }

            /* Hero text parallax — smooth opposite drift */
            if (heroWordsRef.current) {
                gsap.fromTo(
                    heroWordsRef.current,
                    { y: 0 },
                    {
                        y: 120,
                        ease: "none",
                        scrollTrigger: {
                            trigger: heroRef.current,
                            start: "5% top",
                            end: "bottom top",
                            scrub: 1.2,
                        },
                    }
                );
            }

            /* Scroll-triggered text stroke transition */
            if (words) {
                words.forEach((word) => {
                    gsap.to(word, {
                        scrollTrigger: {
                            trigger: heroRef.current,
                            start: "20% top",
                            end: "60% top",
                            scrub: 1,
                            onUpdate: (self) => {
                                if (self.progress > 0.3) {
                                    (word as HTMLElement).classList.add(
                                        "pp-hero__word--stroke"
                                    );
                                } else {
                                    (word as HTMLElement).classList.remove(
                                        "pp-hero__word--stroke"
                                    );
                                }
                            },
                        },
                    });
                });
            }

            /* Floating CTA entrance */
            const floatCta = containerRef.current?.querySelector(
                ".pp-hero__float-cta"
            );
            if (floatCta) {
                gsap.fromTo(
                    floatCta,
                    { scale: 0, opacity: 0 },
                    {
                        scale: 1,
                        opacity: 1,
                        duration: 0.8,
                        ease: "back.out(2)",
                        delay: 1,
                    }
                );
            }

            /* Programs cards stagger */
            const programCards =
                programsRef.current?.querySelectorAll(".pp-programs__card");
            programCards?.forEach((card) => {
                gsap.fromTo(
                    card,
                    { y: 80, opacity: 0 },
                    {
                        y: 0,
                        opacity: 1,
                        duration: 1,
                        ease: "power2.out",
                        scrollTrigger: {
                            trigger: card,
                            start: "top 85%",
                            toggleActions: "play none none none",
                        },
                    }
                );
            });

            /* Trainers cards stagger */
            const trainerCards =
                trainersRef.current?.querySelectorAll(".pp-trainers__card");
            trainerCards?.forEach((card, i) => {
                gsap.fromTo(
                    card,
                    { y: 60, opacity: 0 },
                    {
                        y: 0,
                        opacity: 1,
                        duration: 0.8,
                        ease: "power2.out",
                        delay: i * 0.1,
                        scrollTrigger: {
                            trigger: card,
                            start: "top 88%",
                            toggleActions: "play none none none",
                        },
                    }
                );
            });
        }, containerRef);

        return () => ctx.revert();
    }, []);

    const toggleAccordion = (index: number) => {
        setOpenAccordion(openAccordion === index ? null : index);
    };

    return (
        <div className="pp" ref={containerRef}>
            {/* ── Fixed Navbar ── */}
            <nav className="pp-nav">
                <a href="#" className="pp-nav__logo">
                    ATHLETE ASTA
                </a>
                <div className="pp-nav__links">
                    <a href="#programs" className="pp-nav__link">
                        Workouts
                    </a>
                    <a href="#mission" className="pp-nav__link">
                        Schedule
                    </a>
                    <a href="#trainers" className="pp-nav__link">
                        About
                    </a>
                    <a href="#" className="pp-nav__link">
                        Plans
                    </a>
                    <a href="#" className="pp-nav__link">
                        Pricing
                    </a>
                    <a href="#footer" className="pp-nav__link">
                        Contact
                    </a>
                    <a href="#" className="pp-nav__cta">
                        SIGN UP
                    </a>
                </div>
            </nav>

            {/* ── Hero — Kinetic Typography ── */}
            <section className="pp-hero" ref={heroRef}>
                <div className="pp-hero__bg-text" ref={heroWordsRef}>
                    {HERO_WORDS.map((word, i) => (
                        <div key={i} className="pp-hero__word-wrap">
                            <span className="pp-hero__word">{word}</span>
                        </div>
                    ))}
                </div>

                <div className="pp-hero__media" ref={heroMediaRef}>
                    {HERO_IMAGES.map((src, i) => (
                        <div key={i} className="pp-hero__img-card">
                            <img
                                src={src}
                                alt={`Athlete ${i + 1}`}
                                loading="eager"
                            />
                        </div>
                    ))}
                </div>

                <span className="pp-hero__script">With Asta</span>

                <a href="#" className="pp-hero__float-cta">
                    SIGN UP
                </a>
            </section>

            {/* ── Programs — Two-Column Grid ── */}
            <section className="pp-programs" id="programs" ref={programsRef}>
                <div className="pp-programs__grid">
                    <div className="pp-programs__card">
                        <img
                            src={PROGRAM_IMAGES[0]}
                            alt="Exercise with an athlete"
                            className="pp-programs__card-img"
                        />
                        <div className="pp-programs__card-overlay" />
                        <div className="pp-programs__card-content">
                            <h3 className="pp-programs__card-title">
                                Exercise with
                                <br />
                                an athlete
                            </h3>
                        </div>
                    </div>

                    <div className="pp-programs__card">
                        <img
                            src={PROGRAM_IMAGES[1]}
                            alt="Sports and nutrition programs"
                            className="pp-programs__card-img"
                        />
                        <div className="pp-programs__card-overlay" />
                        <div className="pp-programs__card-content">
                            <h3 className="pp-programs__card-title">
                                Sports & nutrition
                                <br />
                                programs
                            </h3>
                            <p className="pp-programs__card-desc">
                                Detailed nutrition plans and sports programs for
                                individuals and groups. Tailored to your goals.
                            </p>
                            <a href="#" className="pp-programs__card-cta">
                                ORDER
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── Mission Accordion ── */}
            <section className="pp-mission" id="mission">
                <div className="pp-mission__bg">
                    <img
                        src={MISSION_BG}
                        alt="Athlete training"
                        loading="lazy"
                    />
                </div>
                <div className="pp-mission__content">
                    <div className="pp-mission__header">
                        <p className="pp-mission__label">WHO WE ARE</p>
                        <h2 className="pp-mission__title">
                            OUR
                            <br />
                            MISSION
                        </h2>
                    </div>

                    <div className="pp-accordion">
                        {ACCORDION_ITEMS.map((item, i) => (
                            <div
                                key={i}
                                className="pp-accordion__item"
                                onClick={() => toggleAccordion(i)}
                            >
                                <div className="pp-accordion__header">
                                    <span className="pp-accordion__label">
                                        {item.label}
                                    </span>
                                    <span
                                        className={`pp-accordion__icon ${openAccordion === i ? "pp-accordion__icon--open" : ""}`}
                                    >
                                        +
                                    </span>
                                </div>
                                <div
                                    className={`pp-accordion__body ${openAccordion === i ? "pp-accordion__body--open" : ""}`}
                                >
                                    <div className="pp-accordion__body-inner">
                                        <p className="pp-accordion__text">
                                            {item.content}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── Trainers — Interactive Grid ── */}
            <section
                className="pp-trainers"
                id="trainers"
                ref={trainersRef}
            >
                <div className="pp-trainers__header">
                    <p className="pp-trainers__label">MEET THE TEAM</p>
                    <h2 className="pp-trainers__title">Trainers</h2>
                </div>

                <div className="pp-trainers__grid">
                    {TRAINERS.map((trainer, i) => (
                        <div key={i} className="pp-trainers__card">
                            <img
                                src={trainer.img}
                                alt={trainer.name}
                                className="pp-trainers__card-img"
                                loading="lazy"
                            />
                            <div className="pp-trainers__card-info">
                                <h4 className="pp-trainers__card-name">
                                    {trainer.name}
                                </h4>
                                <p className="pp-trainers__card-role">
                                    {trainer.role}
                                </p>
                                <a href="#" className="pp-trainers__card-btn">
                                    MORE
                                </a>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* ── Social Feed — Horizontal Carousel ── */}
            <section className="pp-social">
                <div className="pp-social__header">
                    <h2 className="pp-social__title">Join us</h2>
                    <span className="pp-social__handle">@athleteasta</span>
                </div>

                <div className="pp-social__track">
                    {SOCIAL_IMAGES.map((src, i) => (
                        <div key={i} className="pp-social__img">
                            <img
                                src={src}
                                alt={`Social ${i + 1}`}
                                loading="lazy"
                            />
                        </div>
                    ))}
                </div>
            </section>

            {/* ── Footer ── */}
            <footer className="pp-footer" id="footer">
                <div className="pp-footer__cta-block">
                    <h2 className="pp-footer__cta-heading">
                        LET'S TRAIN
                        <br />
                        TOGETHER
                    </h2>
                    <a href="#" className="pp-footer__cta-btn">
                        GET STARTED
                    </a>
                </div>

                <div className="pp-footer__grid">
                    <div className="pp-footer__col">
                        <span className="pp-footer__col-title">Pages</span>
                        <a href="#" className="pp-footer__link">Workouts</a>
                        <a href="#" className="pp-footer__link">Schedule</a>
                        <a href="#" className="pp-footer__link">About</a>
                        <a href="#" className="pp-footer__link">Plans</a>
                    </div>

                    <div className="pp-footer__col">
                        <span className="pp-footer__col-title">Programs</span>
                        <a href="#" className="pp-footer__link">Personal Training</a>
                        <a href="#" className="pp-footer__link">Group Sessions</a>
                        <a href="#" className="pp-footer__link">Nutrition Plans</a>
                        <a href="#" className="pp-footer__link">Online Coaching</a>
                    </div>

                    <div className="pp-footer__col">
                        <span className="pp-footer__col-title">Company</span>
                        <a href="#" className="pp-footer__link">Our Story</a>
                        <a href="#" className="pp-footer__link">Trainers</a>
                        <a href="#" className="pp-footer__link">Testimonials</a>
                        <a href="#" className="pp-footer__link">Careers</a>
                    </div>

                    <div className="pp-footer__col">
                        <span className="pp-footer__col-title">Contact</span>
                        <p className="pp-footer__contact-item">
                            <a href="mailto:TRENERIASTA@GMAIL.COM">TRENERIASTA@GMAIL.COM</a>
                        </p>
                        <p className="pp-footer__contact-item">
                            <a href="tel:+37061735388">+370 617 35388</a>
                        </p>
                    </div>
                </div>

                <div className="pp-footer__socials">
                    <a href="#" className="pp-footer__social-link">Instagram</a>
                    <a href="#" className="pp-footer__social-link">Facebook</a>
                    <a href="#" className="pp-footer__social-link">YouTube</a>
                    <a href="#" className="pp-footer__social-link">TikTok</a>
                </div>

                <div className="pp-footer__bottom">
                    <span className="pp-footer__copy">
                        © 2026 ATHLETE ASTA. All rights reserved.
                    </span>
                    <div className="pp-footer__legal">
                        <a href="#">Privacy Policy</a>
                        <a href="#">Terms of Service</a>
                        <a href="#">Cookie Policy</a>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default PulseAndPower;
