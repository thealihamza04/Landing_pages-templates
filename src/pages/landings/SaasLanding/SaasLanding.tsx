import "./SaasLanding.css";

const SaasLanding = () => {
    return (
        <div className="saas-landing">
            <section className="saas-hero">
                <div className="saas-hero__content">
                    <span className="saas-hero__badge">SaaS Landing Page</span>
                    <h1 className="saas-hero__title">
                        Build Something <span className="gradient-text">Amazing</span>
                    </h1>
                    <p className="saas-hero__subtitle">
                        This is a placeholder for the SaaS landing page. Replace this
                        content with your actual landing page design.
                    </p>
                    <div className="saas-hero__actions">
                        <button className="btn btn--primary">Get Started</button>
                        <button className="btn btn--outline">Learn More</button>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default SaasLanding;
