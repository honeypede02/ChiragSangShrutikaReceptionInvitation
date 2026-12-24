import { useEffect, useRef, useState } from 'react';
import { Music2, VolumeX, CalendarDays, Sparkles, MapPin, ChevronDown } from 'lucide-react';
import GoldDust from './components/GoldDust';
import WeddingDateScratchCard from './components/WeddingDateScratchCard';

const wedding = {
  bride: 'Shrutika',
  groom: 'Chirag',
  events: [
    {
      name: 'Wedding',
      date: '29th January 2027',
      venue: 'Pune, Maharashtra',
      image: '/images/wedding-ceremony.png',
      imageAlt: 'Illustration of the couple in their wedding attire'
    },
    {
      name: 'Reception',
      date: '31st January 2027',
      venue: 'Chowdhary Farms, Umred Road, Nagpur',
      address: 'Near Outer Ring Road, Umred Rd, Vihirgaon, Maharashtra 440034',
      image: '/images/reception.png',
      imageAlt: 'Illustration of the couple in their reception attire',
      mapSearch: 'Choudhary Farms Celebration Lawn & Hall, Near Outer Ring Road, Umred Rd, Vihirgaon, Maharashtra 440034'
    }
  ]
};

function Ornament({ className = '' }) {
  return <div className={`ornament ${className}`} aria-hidden="true"><span>✦</span><i /><span>❀</span><i /><span>✦</span></div>;
}

export default function App() {
  const reception = wedding.events.find((event) => event.name === 'Reception');
  const audioRef = useRef(null);
  const [phase, setPhase] = useState('closed');
  const [musicOn, setMusicOn] = useState(false);
  const [expandedEvent, setExpandedEvent] = useState(null);

  useEffect(() => {
    if (phase === 'opened') return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [phase]);

  function startMusic() {
    if (!audioRef.current) return;
    audioRef.current.play().then(() => {
      setMusicOn(true);
    }).catch(() => {
      setMusicOn(false);
      window.alert('Unable to start the wedding music. Please use the Play music button to try again.');
    });
  }

  function openInvitation() {
    if (phase !== 'closed') return;
    startMusic();
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setPhase('opened');
      return;
    }
    setPhase('opening');
  }

  function finishOpening(event) {
    if (phase === 'opening' && event.propertyName === 'transform') {
      setPhase('opened');
    }
  }

  async function toggleMusic() {
    if (!audioRef.current) return;
    if (musicOn) {
      audioRef.current.pause();
      setMusicOn(false);
    } else {
      try {
        await audioRef.current.play();
        setMusicOn(true);
      } catch {
        setMusicOn(false);
        window.alert('Unable to start the wedding music. Please try again.');
      }
    }
  }

  return (
    <main>
      <div className={`invitation-site${phase === 'opened' ? ' is-visible' : ''}`} aria-hidden={phase !== 'opened'}>
        <GoldDust />
        <audio ref={audioRef} src="/music/The Wedding Song.mp3" loop preload="none" />
        <button className="music-toggle" onClick={toggleMusic} aria-label={musicOn ? 'Turn music off' : 'Turn music on'}>
          {musicOn ? <VolumeX size={17} /> : <Music2 size={17} />}
          <span>{musicOn ? 'Pause music' : 'Play music'}</span>
        </button>

        <section className="hero" id="home">
          <div className="hero-glow" />
          <div className="mandala mandala-left">❋</div><div className="mandala mandala-right">❋</div>
          <div className="hero-inner">
            <div className="topline topline-blessing">
              <span>|| OM SHREE GANESHAYA NAMAH</span>
              <span>॥ श्री जगदंबा माता प्रसन्न ॥</span>
            </div>
            <div className="crest"><img className="ganpati-icon" src="/images/ganpati-transparent.png" alt="" /></div>
            <p className="eyebrow">Together with our families</p>
            <h1>{wedding.groom}<em>&</em>{wedding.bride}</h1>
            <Ornament />
            <p className="invite-copy">Request the pleasure of your company<br />as we celebrate a beautiful beginning.</p>
            <a className="scroll-cue" href="#invitation">SCROLL TO EXPLORE <span>↓</span></a>
          </div>
          <div className="arch arch-one" /><div className="arch arch-two" />
        </section>

        <section className="invitation section" id="invitation">
          <h2>A celebration of<br /><em>love & togetherness</em></h2>
          <p className="body-copy">With immense joy and happiness, we invite you to join us as two hearts come together in a beautiful journey of love and companionship.</p>
          <h3 className="family-heading">Together with our families</h3>
          <div className="family-details">
            <div className="family-detail">
              <span>GROOM'S PARENTS</span>
              <div className="family-names">
                <strong>Mrs. Sakshi Vikas Pede</strong>
                <strong>&</strong>
                <strong>Mr. Vikas Manohar Pede</strong>
              </div>
            </div>
            <div className="family-detail">
              <span>BRIDE'S PARENTS</span>
              <div className="family-names">
                <strong>Mrs. Sushma Mahaveer Dasharathna</strong>
                <strong>&</strong>
                <strong>Mr. Mahaveer Shantappa Dasharathna</strong>
              </div>
            </div>
          </div>
          <WeddingDateScratchCard />
          <div className="signature"><span>With love</span><strong>{wedding.groom} & {wedding.bride}</strong></div>
          <Ornament />
        </section>

        <section className="events section" id="events">
          <div className="section-kicker"><span>03</span> EVENT DETAILS</div>
          <h2>Wedding <em>& Reception</em></h2>
          <div className="event-grid">
            {wedding.events.map((event, index) => (
              <article className={`event-card${expandedEvent === event.name ? ' is-expanded' : ''}`} key={event.name}>
                <button
                  className="event-toggle"
                  type="button"
                  aria-expanded={expandedEvent === event.name}
                  aria-controls={`event-details-${index}`}
                  onClick={() => setExpandedEvent(expandedEvent === event.name ? null : event.name)}
                >
                  <span className="event-number">0{index + 1}</span>
                  <span className="event-icon"><Sparkles size={21} strokeWidth={1.3} /></span>
                  <span className="event-toggle-title" role="heading" aria-level="3">{event.name}</span>
                  <span className="event-toggle-hint">
                    {expandedEvent === event.name ? 'Hide details' : 'View details'}
                    <ChevronDown size={16} aria-hidden="true" />
                  </span>
                </button>
                <div className="event-details" id={`event-details-${index}`} hidden={expandedEvent !== event.name}>
                  <div className="event-detail-copy">
                    <div className="event-meta"><CalendarDays size={16} />{event.date}</div>
                    <div className="event-meta"><MapPin size={16} />{event.venue}</div>
                  </div>
                  <img className="event-image" src={event.image} alt={event.imageAlt} />
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="venues section reception-invitation" id="reception">
          <div className="section-kicker"><span>04</span> RECEPTION INVITATION</div>
          <p className="reception-invitation-copy">You are cordially invited to the Reception of</p>
          <h2 className="reception-couple">{wedding.groom} and {wedding.bride}</h2>
          <div className="venue-grid reception-details">
            <article className="venue-card">
              <span className="venue-type">DATE</span>
              <h3>{reception.date}</h3>
            </article>
            <article className="venue-card">
              <span className="venue-type">VENUE</span>
              <h3>{reception.venue}</h3>
              <p className="venue-address">{reception.address}</p>
            </article>
          </div>
          <div className="reception-map">
            <p className="venue-type">RECEPTION VENUE MAP</p>
            <div className="map-frame">
              <iframe
                title="Chowdhary Farms reception venue map"
                src={`https://www.google.com/maps?q=${encodeURIComponent(reception.mapSearch)}&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
            <a className="gold-button venue-directions" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(reception.mapSearch)}`} target="_blank" rel="noreferrer">
              <MapPin size={16} /> Get directions
            </a>
          </div>
          <footer className="footer">
            <Ornament />
            <p className="footer-message">Awaiting your Presence</p>
            <h2>Pede And Dasharathna Family</h2>
          </footer>
        </section>
      </div>
      {phase !== 'opened' && (
        <section className={`opening-cover opening-cover--${phase}`} aria-label="Wedding invitation envelope">
          <div className="envelope-scene">
            <img className="envelope-art" src="/images/wedding-envelope.png" alt="Burgundy wedding envelope with gold borders and a C and S wax seal" />
            <div className="envelope-glow" aria-hidden="true" />
            <div className="envelope-panels" aria-hidden="true">
              <div className="envelope-panel envelope-panel-left" />
              <div className="envelope-panel envelope-panel-right" onTransitionEnd={finishOpening} />
            </div>
            <button
              type="button"
              className="wax-seal"
              onClick={openInvitation}
              disabled={phase !== 'closed'}
              aria-label="Click the C and S wax seal to open your wedding invitation"
            />
          </div>
          <p className="cover-instruction">You are invited — Tap to Open</p>
        </section>
      )}
    </main>
  );
}
