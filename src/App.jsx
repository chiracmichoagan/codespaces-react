import { useState } from 'react';
import './App.css';

const menuItems = [
  {
    title: 'Le Gro Bowl',
    description: 'Poulet grillé, quinoa, légumes croquants et sauce maison.',
  },
  {
    title: 'Wrap Végé',
    description: 'Falafel, avocat, houmous, tomates confites et salade croquante.',
  },
  {
    title: 'Bruschetta gourmande',
    description: 'Pain grillé, tomates, basilic, mozzarella et pesto.',
  },
  {
    title: 'Tacos du marché',
    description: 'Bœuf mariné, pickles maison, coriandre et salsa douce.',
  },
  {
    title: 'Salade AppetiGro',
    description: 'Lentilles, chèvre frais, betterave, noisettes et vinaigrette miel.',
  },
  {
    title: 'Dessert du jour',
    description: 'Gâteau moelleux, fruits de saison et crème légère.',
  },
];

const galleryImages = [
  {
    src: 'https://picsum.photos/seed/appetigro1/900/600',
    title: 'Food truck en place',
    caption: 'Notre camion prêt à servir des plats gourmands.',
  },
  {
    src: 'https://picsum.photos/seed/appetigro2/900/600',
    title: 'Préparation des recettes',
    caption: 'Produits frais et préparation artisanale.',
  },
  {
    src: 'https://picsum.photos/seed/appetigro3/900/600',
    title: 'Saveurs de rue',
    caption: 'Une ambiance conviviale pour tous les gourmands.',
  },
  {
    src: 'https://picsum.photos/seed/appetigro4/900/600',
    title: 'Team AppetiGro',
    caption: 'Notre équipe dédiée à la cuisine mobile.',
  },
  {
    src: 'https://picsum.photos/seed/appetigro5/900/600',
    title: 'Plats du jour',
    caption: 'Menu coloré et varié chaque semaine.',
  },
  {
    src: 'https://picsum.photos/seed/appetigro6/900/600',
    title: 'Clients heureux',
    caption: 'Des repas savoureux servis avec le sourire.',
  },
];

const locations = [
  { date: '12 juin', place: 'Marché Saint-Martin, Lyon' },
  { date: '18 juin', place: 'Festival Rue Libre, Bordeaux' },
  { date: '25 juin', place: 'Marché des Créateurs, Nantes' },
];

function App() {
  const [page, setPage] = useState('home');
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    eventDate: '',
    message: '',
  });
  const [submitStatus, setSubmitStatus] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    const formData = new FormData();
    formData.append('name', formState.name);
    formData.append('email', formState.email);
    formData.append('eventDate', formState.eventDate);
    formData.append('message', formState.message);

    try {
      const response = await fetch('https://formspree.io/f/yourFormId', {
        method: 'POST',
        body: formData,
        headers: {
          Accept: 'application/json',
        },
      });

      if (response.ok) {
        setSubmitStatus('success');
        setFormState({ name: '', email: '', eventDate: '', message: '' });
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="App">
      <header className="hero-section">
        <div className="hero-copy">
          <span className="eyebrow">Food truck mobile</span>
          <h1>AppetiGro</h1>
          <p className="tagline">
            Des saveurs de rue givrées, des menus gourmands et une cuisine
            ambulante qui s’adapte à vos envies.
          </p>
          <nav className="hero-nav">
            <button type="button" className="nav-link" onClick={() => setPage('home')}>
              Accueil
            </button>
            <button type="button" className="nav-link" onClick={() => setPage('gallery')}>
              Galerie
            </button>
            <button type="button" className="nav-link" onClick={() => setPage('about')}>
              À propos
            </button>
            <button type="button" className="button primary" onClick={() => setPage('home')}>
              Réserver
            </button>
          </nav>
        </div>
        <div className="hero-visual">
          <div className="truck-card">
            <span className="truck-icon">🚚</span>
            <p>Votre cuisine de rue de confiance</p>
          </div>
        </div>
      </header>

      {page === 'home' ? (
        <main>
          <section className="about-section" id="about">
            <div>
              <h2>Bienvenue chez AppetiGro</h2>
              <p>
                AppetiGro, c’est un food truck engagé qui marie créativité et
                authenticité. Nous cuisinons avec des produits locaux et des
                recettes adaptées à chaque moment de la journée.
              </p>
            </div>
            <div className="about-list">
              <article>
                <h3>Menus du jour</h3>
                <p>Des plats renouvelés chaque semaine pour surprendre vos papilles.</p>
              </article>
              <article>
                <h3>Événements</h3>
                <p>
                  Présence sur les marchés, anniversaires, mariages et pauses
                  d’entreprise.
                </p>
              </article>
              <article>
                <h3>Produits locaux</h3>
                <p>Végétal, viande ou poisson, nos ingrédients sont choisis près de chez vous.</p>
              </article>
            </div>
          </section>

          <section className="menu-section" id="menu">
            <h2>Menu détaillé</h2>
            <div className="menu-grid">
              {menuItems.map((item) => (
                <article key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="events-section" id="events">
            <h2>Événements & réservations</h2>
            <div className="events-columns">
              <div>
                <p>
                  AppetiGro est disponible pour tous types d’événements :
                  concerts, marchés, team building, anniversaires et afterworks.
                </p>
                <ul>
                  <li>Service traiteur mobile</li>
                  <li>Formules sur mesure</li>
                  <li>Options vegan, sans gluten et à emporter</li>
                </ul>
              </div>
              <div className="event-card">
                <h3>Réservez votre date</h3>
                <p>Dites-nous où et quand, nous apportons la cuisine et l’ambiance.</p>
              </div>
            </div>
          </section>

          <section className="locations-section" id="locations">
            <h2>Nos prochains emplacements</h2>
            <div className="locations-grid">
              {locations.map((location) => (
                <div className="location-card" key={location.place}>
                  <strong>{location.date}</strong>
                  <p>{location.place}</p>
                </div>
              ))}
            </div>
            <div className="map-frame-wrapper">
              <iframe
                title="Carte AppetiGro"
                className="map-frame"
                src="https://maps.google.com/maps?q=france&amp;t=m&amp;output=embed"
                loading="lazy"
              />
            </div>
          </section>

          <section className="contact-section" id="contact">
            <div>
              <h2>Contact & réservation</h2>
              <p>
                Pour réserver AppetiGro ou demander un devis, envoyez-nous un message
                via le formulaire ou écrivez à contact@appetigro.fr.
              </p>
            </div>
            <div className="contact-grid">
              <article>
                <h3>Téléphone</h3>
                <p>+33 6 12 34 56 78</p>
              </article>
              <article>
                <h3>Email</h3>
                <p>contact@appetigro.fr</p>
              </article>
              <article>
                <h3>Lieu</h3>
                <p>Marchés et festivals locaux – suivez-nous pour connaître les prochains stops.</p>
              </article>
            </div>
            <form className="contact-form" onSubmit={handleSubmit}>
              <label>
                Nom complet
                <input
                  type="text"
                  name="name"
                  value={formState.name}
                  onChange={handleChange}
                  required
                />
              </label>
              <label>
                Email
                <input
                  type="email"
                  name="email"
                  value={formState.email}
                  onChange={handleChange}
                  required
                />
              </label>
              <label>
                Date de l’événement
                <input
                  type="date"
                  name="eventDate"
                  value={formState.eventDate}
                  onChange={handleChange}
                />
              </label>
              <label>
                Message
                <textarea
                  name="message"
                  value={formState.message}
                  onChange={handleChange}
                  rows="4"
                />
              </label>
              <button type="submit" className="button primary" disabled={isSubmitting}>
                {isSubmitting ? 'Envoi...' : 'Envoyer la demande'}
              </button>
              {submitStatus === 'success' && (
                <p className="form-success">
                  Merci {formState.name || '!' }, votre demande a bien été envoyée.
                </p>
              )}
              {submitStatus === 'error' && (
                <p className="form-error">
                  Une erreur est survenue, veuillez réessayer ou contacter
                  contact@appetigro.fr.
                </p>
              )}
            </form>
          </section>
        </main>
      ) : page === 'about' ? (
        <main className="about-page">
          <section className="about-page-card">
            <h2>À propos de AppetiGro</h2>
            <p>
              AppetiGro est né de la passion pour la cuisine de rue et des bonnes
              tables de quartier. Notre mission est de proposer une nourriture
              accessible, savoureuse et respectueuse des producteurs locaux.
            </p>
            <div className="about-story">
              <div>
                <h3>Notre histoire</h3>
                <p>
                  Fondé par une équipe de cuisiniers créatifs, AppetiGro mélange
                  recettes traditionnelles et inspirations modernes pour créer une
                  expérience conviviale partout où le food truck s’arrête.
                </p>
              </div>
              <div>
                <h3>Notre philosophie</h3>
                <p>
                  Qualité, simplicité et respect de la saisonnalité. Nous voulons
                  faire plaisir à chaque visite, tout en limitant le gaspillage.
                </p>
              </div>
            </div>
            <button type="button" className="button secondary" onClick={() => setPage('home')}>
              Retour à l’accueil
            </button>
          </section>
        </main>
      ) : (
        <main className="gallery-page">
          <section className="gallery-page-card">
            <h2>Galerie AppetiGro</h2>
            <p>
              Découvrez l’ambiance de notre camion, nos plats et nos moments de service
              en plein air.
            </p>
            <div className="gallery-grid">
              {galleryImages.map((image) => (
                <article className="gallery-item" key={image.title}>
                  <img src={image.src} alt={image.title} />
                  <div>
                    <h3>{image.title}</h3>
                    <p>{image.caption}</p>
                  </div>
                </article>
              ))}
            </div>
            <button type="button" className="button secondary" onClick={() => setPage('home')}>
              Retour à l’accueil
            </button>
          </section>
        </main>
      )}

      <footer className="footer">
        <p>AppetiGro – cuisine ambulante créative & engagée.</p>
      </footer>
    </div>
  );
}

export default App;
