"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Close, ZoomIn } from "./icons";
import kitchen from "../../public/images/gal-kitchen.jpg";
import wardrobe from "../../public/images/gal-wardrobe.jpg";
import living from "../../public/images/gal-living.jpg";
import interior from "../../public/images/gal-interior.jpg";
import office from "../../public/images/gal-office.jpg";
import entry from "../../public/images/gal-entry.jpg";

const ITEMS = [
  {
    img: kitchen,
    title: "Kuzhinë sipas masës",
    desc: "Dollapë të lartë në dru lisi, rafte të hapura dhe ishull qendror me hapësira ruajtjeje.",
  },
  {
    img: wardrobe,
    title: "Garderobë e integruar",
    desc: "Deri në tavan, me një seksion të hapur për varje, rafte dhe sirtarë.",
  },
  {
    img: living,
    title: "Njësi muri për sallonin",
    desc: "Dollap TV i varur në dru arra, i shoqëruar me kolona raftesh në dru lisi.",
  },
  {
    img: interior,
    title: "Brenda garderobës",
    desc: "Sirtarë të thellë, shufër varjeje dhe dritë e integruar nën raft.",
  },
  {
    img: office,
    title: "Bibliotekë dhe tavolinë pune",
    desc: "Rafte nga dyshemeja në tavan dhe tavolinë e integruar nën dritare.",
  },
  {
    img: entry,
    title: "Hyrje e organizuar",
    desc: "Bankë me sirtarë, dollap këpucësh me rrashta druri dhe varëse muri.",
  },
];

export default function Gallery() {
  const [index, setIndex] = useState(null);
  const dialogRef = useRef(null);
  const triggerRef = useRef(null);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (index !== null && !d.open) {
      d.showModal();
      document.body.classList.add("is-locked");
    }
  }, [index]);

  useEffect(
    () => () => {
      document.body.classList.remove("is-locked");
    },
    []
  );

  const closeDialog = useCallback(() => {
    dialogRef.current?.close();
  }, []);

  const step = useCallback((dir) => {
    setIndex((i) => (i === null ? i : (i + dir + ITEMS.length) % ITEMS.length));
  }, []);

  const onClose = () => {
    setIndex(null);
    document.body.classList.remove("is-locked");
    const trigger = triggerRef.current;
    if (trigger) requestAnimationFrame(() => trigger.focus({ preventScroll: true }));
  };

  const onDialogKeyDown = (e) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      step(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      step(-1);
    }
  };

  const onDialogClick = (e) => {
    if (e.target === dialogRef.current) closeDialog();
  };

  const current = index !== null ? ITEMS[index] : null;

  return (
    <>
      <div className="gal-grid">
        {ITEMS.map((it, i) => (
          <button
            key={it.title}
            type="button"
            className="gal-card"
            style={{ "--d": `${(i % 3) * 90}ms` }}
            data-reveal
            onClick={(e) => {
              triggerRef.current = e.currentTarget;
              setIndex(i);
            }}
            aria-label={`${it.title} — Shembull. Hap imazhin më të madh`}
          >
            <span className="gal-card__media">
              <Image
                src={it.img}
                alt={`${it.title} — imazh shembull`}
                sizes="(min-width: 1000px) 33vw, (min-width: 620px) 50vw, 100vw"
                loading={i < 3 ? "eager" : "lazy"}
              />
              <span className="gal-card__badge">Shembull</span>
              <span className="gal-card__zoom" aria-hidden="true">
                <ZoomIn size={18} />
              </span>
            </span>
            <span className="gal-card__body">
              <span className="gal-card__title">{it.title}</span>
              <span className="gal-card__desc">{it.desc}</span>
            </span>
          </button>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        className="lightbox"
        aria-label="Galeria — imazh i zmadhuar"
        onClose={onClose}
        onClick={onDialogClick}
        onKeyDown={onDialogKeyDown}
      >
        {current && (
          <div className="lightbox__inner">
            <div className="lightbox__media">
              <button
                type="button"
                className="lightbox__nav lightbox__nav--prev"
                onClick={() => step(-1)}
                aria-label="Imazhi i mëparshëm"
              >
                <ChevronLeft size={22} />
              </button>
              <figure className="lightbox__figure">
                <img
                  src={current.img.src}
                  width={current.img.width}
                  height={current.img.height}
                  alt={`${current.title} — imazh shembull`}
                />
                <span className="gal-card__badge">Shembull</span>
              </figure>
              <button
                type="button"
                className="lightbox__nav lightbox__nav--next"
                onClick={() => step(1)}
                aria-label="Imazhi i radhës"
              >
                <ChevronRight size={22} />
              </button>
            </div>
            <div className="lightbox__bar">
              <div>
                <p className="lightbox__title">{current.title}</p>
                <p className="lightbox__desc">{current.desc}</p>
              </div>
              <span className="lightbox__count" aria-live="polite">
                {index + 1} / {ITEMS.length}
              </span>
            </div>
            <button
              type="button"
              className="lightbox__close"
              onClick={closeDialog}
              aria-label="Mbyll"
            >
              <Close size={20} />
            </button>
          </div>
        )}
      </dialog>
    </>
  );
}
