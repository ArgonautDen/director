import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import redkoHero from '../../assets/redko-hero.webp';
import redkoHeroSecondary from '../../assets/redko-hero2.webp';
import approachPoster from '../../assets/approach-poster.webp';
import './Portfolio.css';
import ProjectsPage from './ProjectsPage.jsx';
import ContactPage from './ContactPage.jsx';

const NAV_LINKS = [
  { page: 'about', hash: '', label: 'О себе' },
  { page: 'works', hash: '#works', label: 'Работы' },
  { page: 'contacts', hash: '#contacts', label: 'Контакты' },
];

const TIMELINE = [
  { year: '2018', text: 'Поступление во ВГИК, мастерская документального кино' },
  { year: '2021', text: 'Интенсив в мастерской Александра Сокурова' },
  { year: '2022', text: '«Дом у реки» — три года съёмок, Астраханская область' },
  { year: '2023', text: 'Диплом ВГИКа. «Тихий берег» — Кинотавр, Канны' },
  { year: '2024', text: 'Новый проект — долгосрочное документальное наблюдение' },
];

const TIMELINE_PHOTOS = Object.values(
  import.meta.glob('../../assets/timeline/*.webp', { eager: true, import: 'default' }),
);

function TimelinePhotos() {
  const [activePhoto, setActivePhoto] = useState(0);
  const [playing, setPlaying] = useState(
    () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );

  useEffect(() => {
    if (!playing) return;

    const timer = window.setInterval(() => {
      setActivePhoto((current) => (current + 1) % TIMELINE_PHOTOS.length);
    }, 3000);

    return () => window.clearInterval(timer);
  }, [playing]);

  return (
    <div className="about__timeline-gallery" data-reveal>
      <div className="about__timeline-photos" role="img" aria-label="Фотогалерея рядом с хронологией">
        {TIMELINE_PHOTOS.map((photo, index) => (
          <img
            key={photo}
            className={index === activePhoto ? 'is-visible' : undefined}
            src={photo}
            alt=""
          />
        ))}
      </div>
      <button type="button" className="about__timeline-playback" onClick={() => setPlaying(!playing)}>
        {playing ? 'Пауза' : 'Запустить смену фото'}
      </button>
    </div>
  );
}

function getActivePage() {
  return NAV_LINKS.find(({ hash }) => hash === window.location.hash)?.page ?? 'about';
}

function NavLinks({ activePage, onNavigate }) {
  return (
    <ul className="portfolio__nav-links">
      {NAV_LINKS.map(({ page, hash, label }) => (
        <li key={page}>
          <a
            href={hash || '#'}
            aria-current={activePage === page ? 'page' : undefined}
            onClick={onNavigate}
          >
            {label}
          </a>
        </li>
      ))}
    </ul>
  );
}

function Nav({ activePage }) {
  const headerRef = useRef(null);
  const toggleRef = useRef(null);
  const [floating, setFloating] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    function syncFloatingMenu() {
      const headerPassed = headerRef.current.getBoundingClientRect().bottom <= 0;
      setFloating(headerPassed);
      if (!headerPassed) setOpen(false);
    }

    syncFloatingMenu();
    window.addEventListener('scroll', syncFloatingMenu, { passive: true });
    window.addEventListener('resize', syncFloatingMenu);
    return () => {
      window.removeEventListener('scroll', syncFloatingMenu);
      window.removeEventListener('resize', syncFloatingMenu);
    };
  }, []);

  function closeMenu() {
    setOpen(false);
    toggleRef.current.focus();
  }

  function handleMenuKey(event) {
    if (event.key === 'Escape' && open) closeMenu();
  }

  return (
    <>
      <nav className="portfolio__nav" aria-label="Главная навигация" ref={headerRef}>
        <a className="portfolio__nav-brand" href="#" aria-label="Редько, главная">
          <span className="portfolio__nav-clapper" aria-hidden="true" />
          <span className="portfolio__nav-name">Редько</span>
        </a>
        <NavLinks activePage={activePage} />
      </nav>
      <div
        className="portfolio__floating-menu"
        data-visible={floating}
        inert={!floating}
        onKeyDown={handleMenuKey}
      >
        <button
          className="portfolio__menu-toggle"
          type="button"
          ref={toggleRef}
          aria-label={open ? 'Закрыть меню' : 'Открыть меню'}
          aria-expanded={open}
          aria-controls="floating-navigation"
          onClick={() => setOpen(!open)}
        >
          <span aria-hidden="true" />
        </button>
        <nav id="floating-navigation" aria-label="Меню при прокрутке" hidden={!open}>
          <NavLinks activePage={activePage} onNavigate={closeMenu} />
        </nav>
      </div>
    </>
  );
}

function ApproachVideo() {
  const [autoPlay] = useState(
    () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );

  return (
    <video
      className="about__approach-video" data-reveal
      src={`${import.meta.env.BASE_URL}approach-loop.mp4`}
      width="960"
      height="562"
      autoPlay={autoPlay}
      loop
      muted
      playsInline
      poster={approachPoster}
      preload="none"
      aria-hidden="true"
    />
  );
}

function AboutPage() {
  return (
    <>
      <header className="about__hero">
        <div className="about__hero-content" data-reveal>
          <h1 className="about__hero-h1">Редько Марина Романовна</h1>
          <p className="about__hero-sub">Режиссёр</p>
          <p className="about__bio">
            Я Марина Редько, режиссёр. Мне интересны истории, которые раскрываются
            через детали: интонацию, жест, паузу в разговоре. В кадре я ищу моменты,
            в которых человек может остаться собой.
          </p>
          <img
            className="about__hero-secondary"
            src={redkoHeroSecondary}
            alt=""
            width="1024"
            height="422"
          />
        </div>
        <img
          className="about__hero-portrait" data-reveal
          src={redkoHero}
          alt="Портрет Марины Редько"
          width="1024"
          height="1280"
          fetchPriority="high"
        />
      </header>
      <section className="about__approach" aria-labelledby="approach-title">
        <div className="about__approach-intro">
          <article className="about__approach-card" data-reveal>
            <h2 id="approach-title">Подход</h2>
            <p>
              Начинаю с разговора и наблюдения. Мне важно понять, как человек
              двигается и говорит в привычной для него среде.
            </p>
          </article>
          <ApproachVideo />
        </div>
        <article className="about__approach-card about__approach-card--work" data-reveal>
          <h2>Работа</h2>
          <p>
            Вместе с командой ищу форму истории. В монтаже проверяю, где кадру
            нужно дать больше времени, а где достаточно одного взгляда.
          </p>
        </article>
      </section>
      <section className="about__timeline" aria-labelledby="timeline-title">
        <div>
          <h2 id="timeline-title" data-reveal>Хронология</h2>
          <dl className="about__timeline-list">
            {TIMELINE.map(({ year, text }) => (
              <div className="about__timeline-row" data-reveal key={year}>
                <dt><time dateTime={year}>{year}</time></dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
        </div>
        <TimelinePhotos />
      </section>
    </>
  );
}

export default function Portfolio() {
  const [activePage, setActivePage] = useState(getActivePage);

  const viewRef = useRef(null);

  useLayoutEffect(() => {
    if (!window.IntersectionObserver || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const elements = viewRef.current.querySelectorAll('[data-reveal]');
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (isIntersecting) {
          target.dataset.reveal = 'visible';
          observer.unobserve(target);
        }
      }
    }, { threshold: 0.1 });

    for (const element of elements) {
      element.dataset.reveal = 'pending';
      observer.observe(element);
    }

    return () => {
      observer.disconnect();
      for (const element of elements) {
        element.dataset.reveal = '';
      }
    };
  }, [activePage]);

  useEffect(() => {
    function syncPage() {
      setActivePage(getActivePage());
      window.scrollTo(0, 0);
    }

    window.addEventListener('hashchange', syncPage);
    return () => window.removeEventListener('hashchange', syncPage);
  }, []);

  return (
    <div className="portfolio">
      <Nav activePage={activePage} />
      <main className="portfolio__view" ref={viewRef}>
        {activePage === 'about' && <AboutPage />}
        {activePage === 'works' && <ProjectsPage />}
        {activePage === 'contacts' && <ContactPage />}
      </main>
      <footer className="portfolio__bar">
        <span className="portfolio__bar-text">Редько Марина Романовна</span>
      </footer>
    </div>
  );
}
