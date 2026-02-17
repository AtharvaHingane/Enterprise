import GlitchText from '../Components/GlitchText';
import '../Style/Contact.css';
import { VscGithub, VscTwitter, VscGlobe } from 'react-icons/vsc';

function Contact() {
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
                    Contact Us
                </GlitchText>
            </div>

            <div className="contact-container">

                <div className="contact-layout">

                    {/* Contact Info Side */}
                    <div className="glass-panel contact-info">
                        <div className="info-item">
                            <h3>Available at</h3>
                            <p>All over the world<br />Pune, Maharashtra, India</p>
                        </div>

                        <div className="info-item">
                            <h3>Email</h3>
                            <p>[atharvhingane220@gmail.com]<br />[psyyduckk220@gmail.com]</p>
                        </div>

                        <div className="info-item">
                            <h3>Phone</h3>
                            <p>+91 9172687907</p>
                        </div>

                        <div className="info-item">
                            <h3>Updates On Sociels</h3>
                            <p>Instagram </p>
                            <p>Twitter</p>
                            <p>GitHub</p>
                        </div>

                        <div className="social-links">
                            <div className="social-btn"><VscGithub size={20} /></div>
                            <div className="social-btn"><VscTwitter size={20} /></div>
                            <div className="social-btn"><VscGlobe size={20} /></div>
                        </div>
                    </div>

                    {/* Contact Form Side */}
                    <div className="glass-panel contact-form-wrapper">
                        <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
                            <div className="form-group">
                                <label>Name</label>
                                <input type="text" className="form-input" placeholder="Your name" />
                            </div>

                            <div className="form-group">
                                <label>Email</label>
                                <input type="email" className="form-input" placeholder="Your email address" />
                            </div>

                            <div className="form-group">
                                <label>Message</label>
                                <textarea className="form-textarea" placeholder="Tell us about your project..."></textarea>
                            </div>

                            <button type="submit" className="submit-btn">Send Message</button>
                        </form>
                    </div>

                </div>

            </div>
        </div>
    );
}

export default Contact;
