'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  DEFAULT_GUEST_NOTES,
  GuestNote,
  GuidedTour,
  INSOLITES,
  ROOMS,
  ROOM_BY_ID,
  RoomId,
  TOURS,
  WORKS,
  WorkKind,
} from '@/data/works';
import { useMuseum } from '@/components/providers/MuseumProvider';
import { readStore, writeStore } from '@/lib/storage';
import { StarfieldCanvas } from './StarfieldCanvas';
import { WorkModal } from './WorkModal';

const normalizeStr = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();

const EXPO_END = new Date('2026-12-04T08:00:00+01:00').getTime();

export function MuseumHubClient() {
  const { seenWorks, memoryPercent, badges } = useMuseum();

  // Salles & filtres
  const [selectedRoom, setSelectedRoom] = useState<RoomId>('all');
  const [selectedKind, setSelectedKind] = useState<'all' | WorkKind>('all');
  const [query, setQuery] = useState('');

  // Modale / Visite guidée
  const [modalList, setModalList] = useState<string[]>([]);
  const [modalIndex, setModalIndex] = useState<number>(0);
  const [activeTour, setActiveTour] = useState<GuidedTour | null>(null);

  // Frise 2006–2046
  const [timelineYear, setTimelineYear] = useState<number>(2012);

  // Expo éphémère
  const [dayIndex, setDayIndex] = useState<number>(0);
  const [expoIdx, setExpoIdx] = useState<number>(0);
  const [countdown, setCountdown] = useState<[number, number, number, number]>([0, 0, 0, 0]);

  // Livre d'or
  const [notes, setNotes] = useState<GuestNote[]>(DEFAULT_GUEST_NOTES);
  const [guestName, setGuestName] = useState('');
  const [guestRoom, setGuestRoom] = useState<RoomId>('all');
  const [guestMsg, setGuestMsg] = useState('');

  useEffect(() => {
    const idx = Math.floor(Date.now() / 86400000) % INSOLITES.length;
    setDayIndex(idx);
    setExpoIdx(idx);
    setNotes(readStore<GuestNote[]>('notes', DEFAULT_GUEST_NOTES));
  }, []);

  useEffect(() => {
    const tick = () => {
      let s = Math.max(0, Math.floor((EXPO_END - Date.now()) / 1000));
      const d = Math.floor(s / 86400);
      s %= 86400;
      const h = Math.floor(s / 3600);
      s %= 3600;
      const m = Math.floor(s / 60);
      s %= 60;
      setCountdown([d, h, m, s]);
    };
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  const filteredWorks = useMemo(() => {
    const q = normalizeStr(query.trim());
    return WORKS.filter(
      (w) =>
        (selectedRoom === 'all' || w.room === selectedRoom) &&
        (selectedKind === 'all' || w.kind === selectedKind) &&
        (!q ||
          normalizeStr(`${w.title} ${w.text} ${w.year} ${ROOM_BY_ID[w.room].name}`).includes(q))
    );
  }, [selectedRoom, selectedKind, query]);

  const timelineItems = useMemo(() => {
    const exact = WORKS.filter((w) => w.year === timelineYear);
    if (exact.length > 0) return { exact: true, items: exact };
    const nearest = WORKS.reduce((a, b) =>
      Math.abs(b.year - timelineYear) < Math.abs(a.year - timelineYear) ? b : a
    );
    return { exact: false, items: [nearest] };
  }, [timelineYear]);

  const openWork = (id: string, list: string[], tour: GuidedTour | null = null) => {
    setModalList(list);
    setModalIndex(Math.max(0, list.indexOf(id)));
    setActiveTour(tour);
  };

  const closeModal = () => {
    setModalList([]);
    setActiveTour(null);
  };

  const handleGuestSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const name = guestName.trim();
    const msg = guestMsg.trim();
    if (!name || !msg) return;
    const next = [
      ...notes,
      { name, room: guestRoom, msg, date: new Date().toISOString().slice(0, 10) },
    ];
    setNotes(next);
    writeStore('notes', next);
    setGuestName('');
    setGuestMsg('');
  };

  const currentInsolite = INSOLITES[expoIdx] ?? INSOLITES[0];
  const posPercent = (y: number) => `${((y - 2006) / 40) * 100}%`;

  return (
    <>
      <header className="hero" id="top">
        <StarfieldCanvas />
        <div className="wrap">
          <span className="badge">Nuit de l&apos;Info · 20ème édition · Équipe ISETCH X</span>
          <h1>
            Le musée des <em>réussites de l&apos;Humanité</em>, de 2006 à 2046
          </h1>
          <p className="lead">
            Vous revenez de 2046. Avant que vos souvenirs du futur ne s&apos;effacent, venez
            découvrir les inventions, découvertes et aventures humaines qui ont façonné ces quarante
            années, celles qui ont déjà eu lieu et celles qui restent à construire.
          </p>
          <div className="cta">
            <button
              type="button"
              className="btn btn-y"
              onClick={() => openWork(TOURS[0].ids[0], TOURS[0].ids, TOURS[0])}
            >
              ▶ Commencer la visite guidée
            </button>
            <a href="#salles" className="btn btn-o">
              Explorer les salles
            </a>
            <Link href="/cyber-escape/" className="btn btn-o">
              🔐 Cyber Escape
            </Link>
            <Link href="/detective-ia/" className="btn btn-o">
              🕵️ To IA or not to BE
            </Link>
          </div>

          <div className="memory" aria-live="polite">
            <div className="memory-top">
              <span>🧠 Souvenirs du futur</span>
              <b>{memoryPercent}%</b>
            </div>
            <div className="gauge">
              <div style={{ width: `${memoryPercent}%` }} />
            </div>
            <small>
              {seenWorks.length === WORKS.length ? (
                '🎉 Tous vos souvenirs du futur sont sauvés. Merci pour votre visite !'
              ) : (
                <>
                  Chaque œuvre consultée sauve un souvenir : <b>{seenWorks.length}</b> /{' '}
                  <span>{WORKS.length}</span>
                </>
              )}
            </small>
          </div>
        </div>
      </header>

      <main id="main">
        {/* Ailes immersives & défis */}
        <section className="block alt" aria-labelledby="wings-title">
          <div className="wrap">
            <div className="kicker">Parcours immersifs & Défis 2026</div>
            <h2 id="wings-title">Les ailes spéciales du musée</h2>
            <p className="intro">
              En plus du catalogue principal 2006–2046, explorez nos salles thématiques dédiées et
              relevez les deux défis de l&apos;équipe <strong>ISETCH X</strong>.
            </p>
            <div className="wings-grid">
              <Link href="/portail/" className="wing-card">
                <span className="wing-ico" aria-hidden="true">🌌</span>
                <h3>Portail ISETCH × Google Club</h3>
                <p>Accueil cosmique animé avec polaroïds du futur et cité lumineuse.</p>
                <span className="wing-cta">Ouvrir le portail →</span>
              </Link>
              <Link href="/time-shift/" className="wing-card">
                <span className="wing-ico" aria-hidden="true">📡</span>
                <h3>TIME//SHIFT · Transmission</h3>
                <p>Matrice de transmission d&apos;urgence temporelle avant d&apos;entrer dans les défis.</p>
                <span className="wing-cta">Recevoir le signal →</span>
              </Link>
              <Link href="/chronos/" className="wing-card">
                <span className="wing-ico" aria-hidden="true">⏳</span>
                <h3>CHRONOS · Portes du temps</h3>
                <p>Traversée immersive de quatre décennies et horizon des événements.</p>
                <span className="wing-cta">Franchir les portes →</span>
              </Link>
              <Link href="/salles/sante/" className="wing-card wing-health">
                <span className="wing-ico" aria-hidden="true">💊</span>
                <h3>La Pharmacie du Futur</h3>
                <p>Salle Santé (2016–2026) · Tiroirs Rx, course vaccins ARNm, éthique & quiz.</p>
                <span className="wing-cta">
                  Entrer dans la salle → {badges.health ? `(${badges.health})` : ''}
                </span>
              </Link>
              <Link href="/salles/environnement/" className="wing-card">
                <span className="wing-ico" aria-hidden="true">🌿</span>
                <h3>Environnement (2026–2036)</h3>
                <p>Salle Climat · Ciel dynamique au scroll, frise verte, cartes et quiz.</p>
                <span className="wing-cta">Agir pour le climat →</span>
              </Link>
              <Link href="/salles/technologie/" className="wing-card">
                <span className="wing-ico" aria-hidden="true">🤖</span>
                <h3>Technologie 2046 · Pastel</h3>
                <p>Salle Tech · Réseau neuronal, voitures volantes et futur apaisé.</p>
                <span className="wing-cta">Explorer la tech →</span>
              </Link>
              <Link href="/salles/espace/" className="wing-card wing-space">
                <span className="wing-ico" aria-hidden="true">🪐</span>
                <h3>Mission 2046 : Espace</h3>
                <p>Salle Espace (2036–2046) · 10 missions lunaires et stellaires, capsule & quiz.</p>
                <span className="wing-cta">
                  Décoller → {badges.space ? `(${badges.space})` : ''}
                </span>
              </Link>
              <Link href="/cyber-escape/" className="wing-card wing-cyber">
                <span className="wing-ico" aria-hidden="true">🔐</span>
                <h3>Cyber Escape : Protocole Mnémosyne</h3>
                <p>Défi AMAN Technologies · 3 salles (Web, César clé 20, Forensics) pour sauver les archives.</p>
                <span className="wing-cta">
                  Déverrouiller le coffre → {badges.cyber ? `(${badges.cyber})` : ''}
                </span>
              </Link>
              <Link href="/inspecteur-pixel" className="wing-card wing-ai">
                <span className="wing-ico" aria-hidden="true">🎭</span>
                <h3>À peu près humain · Pixel</h3>
                <p>Défi Deliwrapp & Co · 6 questions avec l&apos;Inspecteur Pixel et carnet d&apos;indices.</p>
                <span className="wing-cta">Affronter Pixel →</span>
              </Link>
              <Link href="/detective-ia" className="wing-card wing-ai">
                <span className="wing-ico" aria-hidden="true">🕵️</span>
                <h3>To IA or not to BE · Turing-46</h3>
                <p>Défi Deliwrapp & Co · Notre détective numérique vous soupçonne d&apos;être une IA.</p>
                <span className="wing-cta">
                  Passer l&apos;interrogatoire → {badges.detective ? `(${badges.detective})` : ''}
                </span>
              </Link>
            </div>
          </div>
        </section>

        {/* Salles */}
        <section className="block" id="salles">
          <div className="wrap">
            <div className="kicker">Collections permanentes</div>
            <h2>Les salles thématiques</h2>
            <p className="intro">
              Chaque salle mêle des réussites <strong>réelles</strong> (2006–2026) et des{' '}
              <strong>souvenirs du futur</strong> (2027–2046), clairement signalés comme imaginés.
              Choisissez une salle ou cherchez une œuvre.
            </p>
            <div className="rooms" role="group" aria-label="Choisir une salle">
              {ROOMS.map((r) => {
                const count =
                  r.id === 'all' ? WORKS.length : WORKS.filter((w) => w.room === r.id).length;
                return (
                  <button
                    key={r.id}
                    type="button"
                    className="room"
                    aria-pressed={selectedRoom === r.id}
                    onClick={() => setSelectedRoom(r.id)}
                  >
                    <span className="ico" aria-hidden="true">
                      {r.ico}
                    </span>
                    <b>{r.name}</b>
                    <small>
                      {count} œuvres · {r.sub}
                    </small>
                  </button>
                );
              })}
            </div>

            <div className="filters">
              <label className="sr" htmlFor="search">
                Rechercher une œuvre
              </label>
              <input
                type="search"
                id="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Rechercher : vaccin, Mars, IA, 2015…"
              />
              <div className="seg" role="group" aria-label="Type d'œuvre">
                {(
                  [
                    ['all', 'Toutes'],
                    ['real', 'Réelles'],
                    ['future', 'Futur'],
                  ] as const
                ).map(([kind, label]) => (
                  <button
                    key={kind}
                    type="button"
                    aria-pressed={selectedKind === kind}
                    onClick={() => setSelectedKind(kind)}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <p className="count" aria-live="polite">
              {filteredWorks.length}{' '}
              {filteredWorks.length > 1 ? 'œuvres exposées' : 'œuvre exposée'}
            </p>

            <div className="grid">
              {filteredWorks.length === 0 ? (
                <p className="empty">
                  Aucune œuvre ne correspond… peut-être reste-t-elle à inventer ?
                </p>
              ) : (
                filteredWorks.map((w) => (
                  <button
                    key={w.id}
                    type="button"
                    className="card"
                    aria-label={`${w.title}, ${w.year}`}
                    onClick={() =>
                      openWork(
                        w.id,
                        filteredWorks.map((x) => x.id)
                      )
                    }
                  >
                    <div
                      className="card-art"
                      style={{ background: ROOM_BY_ID[w.room].color }}
                      aria-hidden="true"
                    >
                      <span className="card-year">{w.year}</span>
                      {w.ico}
                    </div>
                    <div className="card-body">
                      {w.kind === 'real' ? (
                        <span className="tag real">✔ Réalité</span>
                      ) : (
                        <span className="tag future">✦ Souvenir du futur</span>
                      )}
                      <h3>{w.title}</h3>
                      <p>{w.text.slice(0, 90)}…</p>
                      {seenWorks.includes(w.id) && (
                        <span className="seen">✓ souvenir sauvé</span>
                      )}
                    </div>
                  </button>
                ))
              )}
            </div>
          </div>
        </section>

        {/* Frise */}
        <section className="block alt" id="frise">
          <div className="wrap">
            <div className="kicker">Voyage dans le temps</div>
            <h2>La frise 2006 – 2046</h2>
            <p className="intro">
              Faites glisser le curseur pour voyager année par année. La ligne jaune marque
              aujourd&apos;hui, 2026 : tout ce qui se trouve à droite reste à inventer.
            </p>
            <div className="timeline">
              <div>
                <span className="year-big">{timelineYear}</span>
                <span
                  className="year-era"
                  style={{ color: timelineYear <= 2026 ? 'var(--real)' : 'var(--future)' }}
                >
                  {timelineYear < 2026
                    ? "· passé réel"
                    : timelineYear === 2026
                    ? "· aujourd'hui"
                    : '· souvenir du futur'}
                </span>
              </div>

              <div className="ticks">
                <div className="today-line" style={{ left: posPercent(2026) }}>
                  <span>2026 · aujourd&apos;hui</span>
                </div>
                {WORKS.map((w) => (
                  <button
                    key={w.id}
                    type="button"
                    className={`tick ${w.kind}${w.year === timelineYear ? ' now' : ''}`}
                    style={{ left: posPercent(w.year) }}
                    aria-label={`${w.year} : ${w.title}`}
                    onClick={() => setTimelineYear(w.year)}
                  />
                ))}
              </div>

              <label className="sr" htmlFor="yearRange">
                Année
              </label>
              <input
                type="range"
                id="yearRange"
                min={2006}
                max={2046}
                value={timelineYear}
                onChange={(e) => setTimelineYear(Number(e.target.value))}
              />
              <div className="tl-scale">
                <span>2006</span>
                <span>2016</span>
                <span>2026</span>
                <span>2036</span>
                <span>2046</span>
              </div>

              <div className="tl-items" aria-live="polite">
                {!timelineItems.exact && (
                  <p style={{ color: 'var(--muted)', margin: 0 }}>
                    Pas d&apos;œuvre en {timelineYear}. La plus proche :
                  </p>
                )}
                {timelineItems.items.map((w) => (
                  <button
                    key={w.id}
                    type="button"
                    className="tl-item"
                    onClick={() =>
                      openWork(
                        w.id,
                        WORKS.map((x) => x.id)
                      )
                    }
                  >
                    <span className="e" aria-hidden="true">
                      {w.ico}
                    </span>
                    <span>
                      <b>
                        {w.year} · {w.title}
                      </b>
                      <br />
                      <small>
                        {w.kind === 'real' ? 'Réalité' : 'Souvenir du futur'} ·{' '}
                        {ROOM_BY_ID[w.room].name}
                      </small>
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Visites guidées */}
        <section className="block" id="visites">
          <div className="wrap">
            <div className="kicker">Avec un guide</div>
            <h2>Les visites guidées</h2>
            <p className="intro">
              Choisissez un parcours. Le guide vous accompagne œuvre par œuvre et peut lire les
              textes à voix haute.
            </p>
            <div className="tours">
              {TOURS.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  className="tour"
                  onClick={() => openWork(t.ids[0], t.ids, t)}
                >
                  <span className="ico" aria-hidden="true">
                    {t.ico}
                  </span>
                  <h3>{t.name}</h3>
                  <p>{t.desc}</p>
                  <small>
                    {t.ids.length} étapes · environ {t.ids.length * 2} min ▶
                  </small>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Expo éphémère */}
        <section className="block alt" id="expo">
          <div className="wrap">
            <div className="expo">
              <div>
                <div className="kicker" style={{ color: '#b9c6ea' }}>
                  Exposition éphémère
                </div>
                <h2>Collections insolites : les petits génies</h2>
                <p>
                  Inventeurs du dimanche, lauréats de concours d&apos;invention, collectifs
                  passionnés et hasards heureux : une sélection d&apos;objets (imaginés) qui a
                  changé le quotidien. L&apos;œuvre vedette change chaque jour.
                </p>
                <p style={{ marginBottom: 0 }}>
                  <b style={{ color: 'var(--yellow)' }}>Fin de l&apos;exposition dans :</b>
                </p>
                <div className="countdown" aria-live="off">
                  {(
                    [
                      [countdown[0], 'jours'],
                      [countdown[1], 'heures'],
                      [countdown[2], 'min'],
                      [countdown[3], 'sec'],
                    ] as const
                  ).map(([val, label]) => (
                    <div key={label}>
                      <b>{String(val).padStart(2, '0')}</b>
                      <span>{label}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <div className="expo-card" aria-live="polite">
                  <div className="e" aria-hidden="true">
                    {currentInsolite.ico}
                  </div>
                  <span className="tag future">✦ {currentInsolite.year} · imaginé</span>
                  <h3>{currentInsolite.title}</h3>
                  <p>{currentInsolite.text}</p>
                  {expoIdx === dayIndex && (
                    <b style={{ color: 'var(--navy)' }}>⭐ Œuvre vedette du jour</b>
                  )}
                </div>
                <div className="dots" role="group" aria-label="Choisir un objet">
                  {INSOLITES.map((item, i) => (
                    <button
                      key={item.title}
                      type="button"
                      aria-label={item.title}
                      aria-current={i === expoIdx ? 'true' : undefined}
                      onClick={() => setExpoIdx(i)}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Livre d'or */}
        <section className="block" id="livre">
          <div className="wrap">
            <div className="banner">À vous de jouer, faites-nous rêver !</div>
            <div className="kicker">Livre d&apos;or</div>
            <h2>Et vous, quelle réussite verrez-vous d&apos;ici 2046 ?</h2>
            <p className="intro">
              Laissez votre souvenir du futur. Les messages sont enregistrés uniquement dans votre
              navigateur.
            </p>
            <div className="guest">
              <form onSubmit={handleGuestSubmit}>
                <label className="sr" htmlFor="gName">
                  Votre prénom
                </label>
                <input
                  id="gName"
                  maxLength={40}
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder="Votre prénom"
                  required
                />
                <label className="sr" htmlFor="gRoom">
                  Salle concernée
                </label>
                <select
                  id="gRoom"
                  value={guestRoom}
                  onChange={(e) => setGuestRoom(e.target.value as RoomId)}
                >
                  {ROOMS.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.id === 'all' ? 'Tout le musée' : `${r.ico} ${r.name}`}
                    </option>
                  ))}
                </select>
                <label className="sr" htmlFor="gMsg">
                  Votre message
                </label>
                <textarea
                  id="gMsg"
                  maxLength={280}
                  value={guestMsg}
                  onChange={(e) => setGuestMsg(e.target.value)}
                  placeholder="En 2046, l'humanité aura…"
                  required
                />
                <button className="btn btn-n" type="submit">
                  Déposer mon souvenir
                </button>
              </form>

              <div className="notes" aria-live="polite">
                {notes
                  .slice()
                  .reverse()
                  .map((n, i) => (
                    <div key={`${n.name}-${n.date}-${i}`} className="note">
                      <b>{n.name}</b>{' '}
                      <small>
                        · {ROOM_BY_ID[n.room]?.name ?? ''} · {n.date}
                      </small>
                      <br />
                      {n.msg}
                    </div>
                  ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <WorkModal
        list={modalList}
        index={modalIndex}
        tour={activeTour}
        onChangeIndex={setModalIndex}
        onClose={closeModal}
      />
    </>
  );
}
