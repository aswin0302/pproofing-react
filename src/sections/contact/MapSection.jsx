import Reveal from '../../components/Reveal'
import SectionHeading from '../../components/SectionHeading'
import { addressText, directionsUrl, mapEmbedUrl } from '../../data/contact'
import './MapSection.css'

function MapSection() {
  return (
    <section className="section" aria-labelledby="map-title">
      <div className="container">
        <Reveal>
          <SectionHeading
            id="map-title"
            eyebrow="Location"
            title="Find Us on the Map"
            description="Visit our location at Balaji Industrial Estate, Senthampalayam, Coimbatore."
          />
        </Reveal>
        <Reveal className="map" delay={0.1}>
          <iframe
            className="map__frame"
            title={`Map showing P&P Roofing at ${addressText}`}
            src={mapEmbedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
          <a className="map__link" href={directionsUrl} target="_blank" rel="noopener noreferrer">
            Open in Google Maps<span className="sr-only"> (opens in a new tab)</span>
          </a>
        </Reveal>
      </div>
    </section>
  )
}

export default MapSection
