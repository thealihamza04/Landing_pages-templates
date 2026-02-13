import type { LandingPageConfig } from "../../types/types";
import SaasLanding from "./SaasLanding/SaasLanding";
import AgencyLanding from "./AgencyLanding/AgencyLanding";
import NotesOnVision from "./NotesOnVision/NotesOnVision";
import PulseAndPower from "./PulseAndPower/PulseAndPower";

/**
 * ★ Landing Pages Registry
 *
 * To add a new landing page:
 * 1. Create a new folder under `pages/landings/YourPageName/`
 * 2. Add `YourPageName.tsx` and `YourPageName.css`
 * 3. Import the component here and add an entry to this array
 */
export const LANDING_PAGES: LandingPageConfig[] = [
    {
        slug: "saas",
        name: "SaaS Landing",
        description: "A modern SaaS product landing page with gradient hero section.",
        component: SaasLanding,
    },
    {
        slug: "agency",
        name: "Agency Landing",
        description: "A creative digital agency landing page with warm color palette.",
        component: AgencyLanding,
    },
    {
        slug: "notes-on-vision",
        name: "Notes on Vision",
        description: "High-end photography portfolio with GSAP animations, image stacking, and masonry gallery.",
        component: NotesOnVision,
    },
    {
        slug: "pulse-and-power",
        name: "Pulse & Power",
        description: "Brutalist sport editorial for Athlete Asta — kinetic typography, training programs, and interactive trainer grid.",
        component: PulseAndPower,
    },
];

