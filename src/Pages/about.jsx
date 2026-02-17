import GlitchText from '../Components/GlitchText';
import aboutData from '../Data/aboutData.json';
import '../Style/About.css';

function About() {
    return (
        <div style={{
            width: '100%',
            minHeight: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            paddingTop: '6rem', // push down below fixed header/pillar
        }}>
            <div style={{ marginBottom: '3rem' }}>
                <GlitchText
                    speed={1}
                    enableShadows
                    enableOnHover={false}
                    className='custom-class'
                >
                    About Us
                </GlitchText>
            </div>

            <div className="about-container">

                {/* Intro Section - Mission & Vision */}
                <section className="about-intro">
                    <p>
                        We are dedicated to empowering enterprises with next-generation technology.
                        Our digital solutions bridge the gap between complex infrastructure and seamless user experiences.
                    </p>
                </section>

                {/* Values Grid */}
                <div className="about-grid">
                    {aboutData.map((item, index) => (
                        <div
                            key={index}
                            className={`about-glass-card ${item.label === 'Culture' || item.label === 'People' ? 'highlight' : ''}`}
                        >
                            <h3 className="about-card-title">{item.title}</h3>
                            <p className="about-card-desc">{item.description}</p>

                            {item.tags && (
                                <div className="about-tags">
                                    {item.tags.map((tag, i) => (
                                        <span key={i} className="about-tag">{tag}</span>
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

export default About;
