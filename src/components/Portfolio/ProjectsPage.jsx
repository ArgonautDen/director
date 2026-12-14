import { useState } from 'react';
import episodePoster from '../../assets/episode-1-poster.webp';
import episode2Poster from '../../assets/episode-2-poster.webp';
import episode3Poster from '../../assets/episode-3-poster.webp';
import episode4Poster from '../../assets/episode-4-poster.webp';
import './ProjectsPage.css';

/* ─── DATA ──────────────────────────────────────────────────
   videoSrc — адрес видеофайла, embedSrc — адрес встроенного плеера.
   poster — превью-кадр для <video>, тоже заменяется на реальное фото.
─────────────────────────────────────────────────────────── */
const PROJECTS = [
  {
    id: 'tihy-bereg',
    index: '01',
    title: 'Тихий берег',
    year: '2023',
    genre: 'Короткий метр',
    duration: '12 мин',
    location: 'Ладога, Россия',
    embedSrc: 'https://drive.google.com/file/d/1E2aFeMnOdxgRsbdhfMuaMvGif9fl4_Li/preview',
    poster: episodePoster,
    thumb: 1,
    description:
      'Восемь дней на берегу Ладожского озера. Фильм о женщине, которая каждое утро приходит к воде и ни разу не заходит в неё.',
    details:
      'Снят на 16 мм плёнку. Мировая премьера на «Кинотавре», программа короткого метра. Отобран на Short Film Corner в Каннах, показан на Beat Film Festival.',
  },
  {
    id: 'dom-u-reki',
    index: '02',
    title: 'Дом у реки',
    year: '2022',
    genre: 'Документальное',
    duration: '58 мин',
    location: 'Астраханская область',
    embedSrc: 'https://drive.google.com/file/d/1T_gPfOmJ65LRjNA00XJg604y7G9HHOKd/preview',
    poster: episode2Poster,
    thumb: 2,
    description:
      'Трёхлетнее наблюдение за семьёй речников на Волге. Без голоса за кадром, без музыки — только время и река.',
    details:
      'Съёмки велись тремя экспедициями по 3–4 месяца. Монтаж занял год. Фильм показан на Artdocfest и фестивале «Зеркало».',
  },
  {
    id: 'utro-v-gorode',
    index: '03',
    title: 'Утро в городе',
    year: '2024',
    genre: 'Рекламный',
    duration: '3 мин',
    location: 'Москва',
    embedSrc: 'https://drive.google.com/file/d/1ectbJ0ZCZmowti5vgpt66Bi2HKdYTnaD/preview',
    poster: episode3Poster,
    thumb: 3,
    description:
      'Рекламный фильм для архитектурного бюро. Город в пять утра — как он существует до людей.',
    details:
      'Съёмка в течение двух недель в разное время суток. Специальный грант на производство.',
  },
  {
    id: 'pole',
    index: '04',
    title: 'Поле',
    year: '2021',
    genre: 'Экспериментальное',
    duration: '22 мин',
    location: 'Курская область',
    embedSrc: 'https://drive.google.com/file/d/1gcYbvSNB8RLe6-jhV-I6cjgXobLIF_Nx/preview',
    poster: episode4Poster,
    thumb: 1,
    description:
      'Учебная работа, ставшая фестивальной. Поле подсолнухов как метафора ожидания.',
    details:
      'Дипломный проект мастерской ВГИК. Отмечен на смотре студенческих работ.',
  },
];

/* ─── ACCORDION ITEM ────────────────────────────────────── */

function EmbeddedVideo({ project }) {
  const [started, setStarted] = useState(false);
  const [playerLoaded, setPlayerLoaded] = useState(false);

  return (
    <div className="proj__video-wrap proj__embed">
      {started && (
        <iframe
          className="proj__video"
          src={project.embedSrc}
          title="Тестовый ролик с Google Диска"
          allow="autoplay; fullscreen"
          allowFullScreen
          onLoad={() => setPlayerLoaded(true)}
        />
      )}
      {!playerLoaded && (
        <button
          type="button"
          className="proj__embed-start"
          disabled={started}
          onClick={() => setStarted(true)}
        >
          <img src={project.poster} alt="" />
          <span>{started ? 'Загружается…' : 'Смотреть тестовый ролик'}</span>
        </button>
      )}
    </div>
  );
}

function ProjectItem({ project, isOpen, onOpen }) {
  return (
    <div
      className={`proj__item${isOpen ? ' proj__item--open' : ''}`}
      data-reveal
    >
      <button type="button" className="proj__strip" aria-expanded={isOpen} onClick={onOpen}>
        <span className="proj__strip-index">{project.index}</span>
        <span className="proj__strip-title">
          {project.poster && (
            <img className="proj__strip-preview" src={project.poster} alt="" width="68" height="38" />
          )}
          <span>{project.title}</span>
        </span>
        <span className="proj__strip-genre">{project.genre}</span>
        <span className="proj__strip-year">{project.year}</span>
        <span className="proj__strip-arrow" aria-hidden="true">
          <span className="proj__arrow-icon" />
        </span>
      </button>

      {/* ── expanded panel ── */}
      <div className="proj__panel" inert={!isOpen}>
        <div className="proj__panel-inner">

          {/* Left: meta + description */}
          <div className="proj__panel-left">
            <div className="proj__meta-row">
              <span className="proj__meta-label">Жанр</span>
              <span className="proj__meta-value">{project.genre}</span>
            </div>
            <div className="proj__meta-row">
              <span className="proj__meta-label">Год</span>
              <span className="proj__meta-value">{project.year}</span>
            </div>
            <div className="proj__meta-row">
              <span className="proj__meta-label">Хронометраж</span>
              <span className="proj__meta-value">{project.duration}</span>
            </div>
            <div className="proj__meta-row">
              <span className="proj__meta-label">Локация</span>
              <span className="proj__meta-value">{project.location}</span>
            </div>

            <p className="proj__desc">{project.description}</p>
            <p className="proj__details">{project.details}</p>
          </div>

          {/* Right: video */}
          <div className="proj__panel-right">
            {project.embedSrc ? (
              isOpen && <EmbeddedVideo project={project} />
            ) : (
              <div className="proj__video-wrap">
                {project.videoSrc ? (
                  <video
                    className="proj__video"
                    src={project.videoSrc}
                    poster={project.poster}
                    controls
                    preload="none"
                    playsInline
                  />
                ) : (
                  /* Placeholder — убрать когда добавите реальное видео */
                  <div className={`proj__video-placeholder proj__video-placeholder--${project.thumb}`}>
                    <span className="proj__placeholder-label">
                      {project.title}<br />
                      <span className="proj__placeholder-sub">{project.duration} · {project.year}</span>
                    </span>
                  </div>
                )}
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}

/* ─── MAIN ──────────────────────────────────────────────── */

export default function ProjectsPage() {
  const [openId, setOpenId] = useState(null);
  function handleOpen(id) {
    setOpenId((prev) => (prev === id ? null : id));
  }

  return (
    <div className="proj">

      {/* ── Page header ── */}
      <header className="proj__header" data-reveal>
        <p className="proj__header-eyebrow">Демонстрационные примеры</p>
        <h1 className="proj__header-h1">Работы</h1>
      </header>

      {/* ── Column headers ── */}
      <div className="proj__cols-head" data-reveal>
        <span className="proj__ch proj__ch--index">#</span>
        <span className="proj__ch proj__ch--title">Название</span>
        <span className="proj__ch proj__ch--genre">Жанр</span>
        <span className="proj__ch proj__ch--year">Год</span>
        <span className="proj__ch proj__ch--arrow" />
      </div>

      {/* ── Accordion list ── */}
      <div className="proj__list">
        {PROJECTS.map((project) => (
          <ProjectItem
            key={project.id}
            project={project}
            isOpen={openId === project.id}
            onOpen={() => handleOpen(project.id)}
          />
        ))}
      </div>

    </div>
  );
}