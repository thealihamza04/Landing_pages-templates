import type { ComponentType } from "react";

export interface LandingPageConfig {
  /** URL slug — used in route `/landing/:slug` */
  slug: string;
  /** Human-readable display name */
  name: string;
  /** Short description shown on the Home page card */
  description: string;
  /** The React component to render */
  component: ComponentType;
}
