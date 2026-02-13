import "./AgencyLanding.css";

const AgencyLanding = () => {
    return (
        <div className="agency-landing">
            <section className="agency-hero">
                <div className="agency-hero__content">
                    <span className="agency-hero__badge">Agency Landing Page</span>
                    <h1 className="agency-hero__title">
                        Creative <span className="agency-gradient-text">Digital Agency</span>
                    </h1>
                    <p className="agency-hero__subtitle">
                        This is a placeholder for the Agency landing page. Replace this
                        content with your actual landing page design.
                    </p>
                    <div className="agency-hero__actions">
                        <button className="btn btn--warm">Our Work</button>
                        <button className="btn btn--outline-warm">Contact Us</button>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default AgencyLanding;
