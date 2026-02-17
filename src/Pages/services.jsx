import GlitchText from '../Components/GlitchText';
import servicesData from '../Data/servicesData.json';
import '../Style/Services.css';

function Services() {
    return (
        <div style={{
            width: '100%',
            minHeight: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            paddingTop: '6rem',
        }}>
            <div style={{ marginBottom: '3rem' }}>
                <GlitchText
                    speed={1}
                    enableShadows
                    enableOnHover={false}
                    className='custom-class'
                >
                    Our Services
                </GlitchText>
            </div>

            <div className="services-container">

                <section className="services-intro">
                    <p>
                        Comprehensive solutions designed to elevate your enterprise.
                        We combine technical expertise with strategic vision to deliver measurable results.
                    </p>
                </section>

                <div className="services-grid">
                    {servicesData.map((service, index) => (
                        <div key={index} className="service-card">
                            <h3 className="service-title">{service.title}</h3>
                            <p className="service-desc">{service.description}</p>
                            <p className="service-details">{service.details}</p>

                            {service.tags && (
                                <div className="service-tags">
                                    {service.tags.map((tag, i) => (
                                        <span key={i} className="service-tag">{tag}</span>
                                    ))}
                                </div>
                            )}
                        </div>
                    ))}
                </div>

            </div>
        </div>
    );
}

export default Services;
