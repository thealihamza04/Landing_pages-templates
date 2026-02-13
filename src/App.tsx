import { Routes, Route, useParams } from "react-router-dom";
import { LANDING_PAGES } from "./pages/landings";
import HomePage from "./pages/Home/HomePage";
import NotFound from "./pages/NotFound/NotFound";
import LandingPageSwitcher from "./components/LandingPageSwitcher/LandingPageSwitcher";

/** Resolves the correct landing page component from the registry based on the URL slug. */
const LandingPageRenderer = () => {
  const { slug } = useParams<{ slug: string }>();
  const page = LANDING_PAGES.find((p) => p.slug === slug);

  if (!page) return <NotFound />;

  const Component = page.component;
  return <Component />;
};

function App() {
  return (
    <>
      <LandingPageSwitcher />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/landing/:slug" element={<LandingPageRenderer />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

export default App;
