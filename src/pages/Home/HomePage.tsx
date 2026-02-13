import { Link } from "react-router-dom";
import { LANDING_PAGES } from "../landings";
import "./HomePage.css";

const HomePage = () => {
    return (
        <div className="home">
            <header className="home__header">
                <h1 className="home__title">Landing Pages</h1>
                <p className="home__subtitle">
                    Browse and preview all available landing page templates
                </p>
            </header>

            <div className="home__grid">
                {LANDING_PAGES.map((page) => (
                    <Link
                        key={page.slug}
                        to={`/landing/${page.slug}`}
                        className="home__card"
                    >
                        <div className="home__card-badge">{page.slug}</div>
                        <h2 className="home__card-title">{page.name}</h2>
                        <p className="home__card-desc">{page.description}</p>
                        <span className="home__card-link">
                            View Page <span aria-hidden="true">→</span>
                        </span>
                    </Link>
                ))}
            </div>
        </div>
    );
};

export default HomePage;
