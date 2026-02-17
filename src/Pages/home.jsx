import MagicBento from '../Components/MagicBento';
import GlitchText from '../Components/GlitchText';
import TiltedCard from '../Components/TiltedCard';
import img1 from '../Assest/Vintage Dodge Challenger Hellcat Patent Poster Prints, 2 Unframed Photos, Wall Art Decor Gifts for Home Office, Garage, Men, Muscle Car Fan.jpg';
import img2 from '../Assest/› EXPULSE 追放 ‹ CYBERGOTHIC KANJI Y2K TYPOGRAPHY.jpg';

const imgs = [
    { img: img1, alt: 'img1' },
    { img: img2, alt: 'img2' },
];

function Home() {
    return (
        <div style={{
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'flex-start',
            paddingTop: '2rem'
        }}>
            <div style={{ width: '100%', maxWidth: '1200px' }}>
                <MagicBento
                    textAutoHide={true}
                    enableStars
                    enableSpotlight
                    enableBorderGlow={true}
                    enableTilt={false}
                    enableMagnetism={false}
                    clickEffect
                    spotlightRadius={510}
                    particleCount={12}
                    glowColor="132, 0, 255"
                    disableAnimations={false}
                />
            </div>

            <GlitchText
                speed={1}
                enableShadows
                enableOnHover={false}
                className='custom-class'
            >Collabrators...</GlitchText>

            <section style={{ position: 'relative', minHeight: 500, width: '100%' }}>
                <div style={{
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    gap: '2rem',
                    padding: '1rem',
                    borderRadius: '1rem',
                    width: '80%',
                    margin: '0 auto',
                    marginTop: '6rem',
                    flexWrap: 'wrap'
                }}>
                    <TiltedCard
                        imageSrc={imgs[0].img}
                        altText={imgs[0].alt}
                        captionText="DODGE"
                        containerHeight="400px"
                        containerWidth="300px"
                        imageHeight="400px"
                        imageWidth="300px"
                        scaleOnHover={1.1}
                        rotateAmplitude={14}
                        showMobileWarning={true}
                        showTooltip={true}
                        overlayContent={null}
                        displayOverlayContent={false}
                    />
                    <TiltedCard
                        imageSrc={imgs[1].img}
                        altText={imgs[1].alt}
                        captionText="CAT TECH"
                        containerHeight="400px"
                        containerWidth="300px"
                        imageHeight="400px"
                        imageWidth="300px"
                        scaleOnHover={1.1}
                        rotateAmplitude={14}
                        showMobileWarning={true}
                        showTooltip={true}
                        overlayContent={null}
                        displayOverlayContent={false}
                    />
                </div>
            </section>
        </div>
    );
}

export default Home;
