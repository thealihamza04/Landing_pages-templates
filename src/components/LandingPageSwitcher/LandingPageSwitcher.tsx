import { useState, useRef, useCallback, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, useMotionValue, useAnimationControls } from "framer-motion";
import { Layers, ArrowLeft, LayoutGrid, Check, X } from "lucide-react";
import { LANDING_PAGES } from "../../pages/landings";
import "./LandingPageSwitcher.css";

const BUTTON_SIZE = 56;
const EDGE_MARGIN = 12;

type DropdownSide = "bottom" | "top";
type DropdownAlign = "left" | "right" | "center";

function getDropdownPosition(
    btnRect: DOMRect
): { side: DropdownSide; align: DropdownAlign; style: React.CSSProperties } {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const gap = 10;

    // Decide side: show above if button is in the lower 40% of viewport
    const side: DropdownSide = btnRect.bottom > vh * 0.6 ? "top" : "bottom";

    // Decide horizontal alignment
    const centerX = btnRect.left + btnRect.width / 2;
    let align: DropdownAlign = "center";
    if (centerX < 140) align = "left";
    else if (centerX > vw - 140) align = "right";

    const style: React.CSSProperties = { position: "absolute" };

    if (side === "bottom") {
        style.top = btnRect.height + gap;
    } else {
        style.bottom = btnRect.height + gap;
    }

    if (align === "left") {
        style.left = 0;
    } else if (align === "right") {
        style.right = 0;
    } else {
        style.left = "50%";
        style.transform = "translateX(-50%)";
    }

    return { side, align, style };
}

function snapToNearestEdge(
    el: HTMLElement
): { x: number; y: number } {
    const rect = el.getBoundingClientRect();
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;

    // Distances to each edge
    const distLeft = cx;
    const distRight = vw - cx;
    const distTop = cy;
    const distBottom = vh - cy;

    const minDist = Math.min(distLeft, distRight, distTop, distBottom);

    // Current position of the element (its CSS offset)
    const parentRect = el.parentElement!.getBoundingClientRect();
    const currentLeft = rect.left - parentRect.left;
    const currentTop = rect.top - parentRect.top;

    let targetLeft = currentLeft;
    let targetTop = currentTop;

    if (minDist === distLeft) {
        targetLeft = EDGE_MARGIN;
    } else if (minDist === distRight) {
        targetLeft = parentRect.width - BUTTON_SIZE - EDGE_MARGIN;
    } else if (minDist === distTop) {
        targetTop = EDGE_MARGIN;
    } else {
        targetTop = parentRect.height - BUTTON_SIZE - EDGE_MARGIN;
    }

    return { x: targetLeft, y: targetTop };
}

const LandingPageSwitcher = () => {
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();
    const containerRef = useRef<HTMLDivElement>(null);
    const switcherRef = useRef<HTMLDivElement>(null);
    const lastDragEnd = useRef(0);

    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const controls = useAnimationControls();

    // Close menu on outside click
    useEffect(() => {
        if (!isOpen) return;
        const handler = (e: PointerEvent) => {
            if (switcherRef.current && !switcherRef.current.contains(e.target as Node)) {
                setIsOpen(false);
            }
        };
        window.addEventListener("pointerdown", handler);
        return () => window.removeEventListener("pointerdown", handler);
    }, [isOpen]);

    // Close menu on route change
    useEffect(() => {
        setIsOpen(false);
    }, [location.pathname]);

    // Set initial position to top-right
    useEffect(() => {
        if (!containerRef.current) return;
        const vw = containerRef.current.offsetWidth;
        x.set(vw - BUTTON_SIZE - EDGE_MARGIN);
        y.set(EDGE_MARGIN);
    }, []);

    const handleDragStart = useCallback(() => {
        setIsOpen(false);
    }, []);

    const handleDragEnd = useCallback(() => {
        // Record when drag ended so we can suppress the click event
        lastDragEnd.current = Date.now();

        if (!switcherRef.current) return;
        const { x: tx, y: ty } = snapToNearestEdge(switcherRef.current);
        controls.start({
            x: tx,
            y: ty,
            transition: { type: "spring", stiffness: 300, damping: 30 },
        });
    }, [controls]);

    const handleClick = useCallback(() => {
        // Suppress click if it happened within 300ms of a drag end
        if (Date.now() - lastDragEnd.current < 300) return;
        setIsOpen((prev) => !prev);
    }, []);

    // Only show on landing pages
    const isLandingPage = location.pathname.startsWith("/landing/");
    if (!isLandingPage) return null;

    const currentSlug = location.pathname.split("/landing/")[1];

    // Compute dropdown position
    let dropdownStyle: React.CSSProperties = {};
    let dropdownSide: DropdownSide = "bottom";
    if (isOpen && switcherRef.current) {
        const btnRect = switcherRef.current.querySelector(".switcher__trigger")!.getBoundingClientRect();
        const pos = getDropdownPosition(btnRect);
        dropdownStyle = pos.style;
        dropdownSide = pos.side;
    }

    return (
        <div className="switcher-container" ref={containerRef}>
            <motion.div
                ref={switcherRef}
                className="switcher"
                drag
                dragConstraints={containerRef}
                dragElastic={0.08}
                dragMomentum={false}
                style={{ x, y }}
                animate={controls}
                onDragStart={handleDragStart}
                onDragEnd={handleDragEnd}
            >
                <button
                    className="switcher__trigger"
                    onClick={handleClick}
                    aria-label="Switch landing page"
                    aria-expanded={isOpen}
                >
                    {isOpen ? (
                        <X className="switcher__icon" />
                    ) : (
                        <Layers className="switcher__icon" />
                    )}
                    <span className="switcher__pulse" />
                </button>

                {isOpen && (
                    <motion.div
                        className="switcher__dropdown"
                        style={dropdownStyle}
                        initial={{ opacity: 0, scale: 0.92 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.18, ease: "easeOut" }}
                    >
                        <div className="switcher__dropdown-header">
                            <span className="switcher__dropdown-label">Navigate</span>
                        </div>

                        <Link
                            to="/"
                            onClick={() => setIsOpen(false)}
                            className="switcher__item"
                        >
                            <span className="switcher__item-icon">
                                <ArrowLeft size={14} />
                            </span>
                            <span className="switcher__item-name">All Pages</span>
                        </Link>

                        <div className="switcher__divider" />

                        <div className="switcher__dropdown-header">
                            <span className="switcher__dropdown-label">Landing Pages</span>
                        </div>

                        {LANDING_PAGES.map((page) => {
                            const isActive = page.slug === currentSlug;
                            return (
                                <Link
                                    key={page.slug}
                                    to={`/landing/${page.slug}`}
                                    onClick={() => setIsOpen(false)}
                                    className={`switcher__item ${isActive ? "switcher__item--active" : ""}`}
                                >
                                    <span className="switcher__item-icon">
                                        <LayoutGrid size={14} />
                                    </span>
                                    <span className="switcher__item-name">{page.name}</span>
                                    {isActive && (
                                        <Check size={14} className="switcher__item-check" />
                                    )}
                                </Link>
                            );
                        })}
                    </motion.div>
                )}
            </motion.div>
        </div>
    );
};

export default LandingPageSwitcher;
