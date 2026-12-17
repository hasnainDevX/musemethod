"use client";

import { useEffect, useRef, useState } from "react";
import Button from "../Button";
import paper from "../../assets/textures/paper-fibre.jpeg";
import logoMark from "../../assets/brand/logo-mark.png";
import { drawStoryCard } from "./storyCard";

// The story card, shown in a white box over a dark wash: the image, then
// "Share to your story" where the device can share files (most phones) and
// "Save the image" everywhere. Escape, the X or the wash close it; Tab stays
// inside while it is open.

const FILE_NAME = "muse-method-content-plan.png";

const ShareDialog = ({ plan, onClose }) => {
  const [card, setCard] = useState(null);
  const [failed, setFailed] = useState(false);
  const [canShare, setCanShare] = useState(false);
  const box = useRef(null);
  const closeButton = useRef(null);

  // Draw the card for this plan
  useEffect(() => {
    let url = null;
    let live = true;
    drawStoryCard({ plan, paperSrc: paper.src, logoSrc: logoMark.src })
      .then((blob) => {
        if (!live) return;
        if (!blob) throw new Error("No image");
        const file = new File([blob], FILE_NAME, { type: "image/png" });
        url = URL.createObjectURL(blob);
        setCanShare(Boolean(navigator.canShare?.({ files: [file] })));
        setCard({ url, file });
      })
      .catch(() => live && setFailed(true));
    return () => {
      live = false;
      if (url) URL.revokeObjectURL(url);
    };
  }, [plan]);

  // Lock the page behind, start on the close button, and hand focus back
  useEffect(() => {
    const root = document.documentElement;
    const before = root.style.overflow;
    root.style.overflow = "hidden";
    const returnTo = document.activeElement;
    closeButton.current?.focus();
    return () => {
      root.style.overflow = before;
      returnTo?.focus?.();
    };
  }, []);

  const onKeyDown = (e) => {
    if (e.key === "Escape") {
      e.preventDefault();
      onClose();
      return;
    }
    if (e.key !== "Tab") return;
    const items = box.current.querySelectorAll("button:not([disabled])");
    const first = items[0];
    const last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  const share = async () => {
    try {
      await navigator.share({ files: [card.file], title: "My next four weeks" });
    } catch {
      // The share sheet was closed; nothing to do
    }
  };

  const save = () => {
    const link = document.createElement("a");
    link.href = card.url;
    link.download = FILE_NAME;
    document.body.append(link);
    link.click();
    link.remove();
  };

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={box}
        role="dialog"
        aria-modal="true"
        aria-labelledby="share-heading"
        onKeyDown={onKeyDown}
        className="relative flex max-h-[94svh] w-full max-w-[760px] flex-col items-center gap-8 overflow-y-auto bg-white px-6 py-10 text-dark md:flex-row md:gap-12 md:p-12"
      >
        <button
          ref={closeButton}
          type="button"
          aria-label="Close"
          onClick={onClose}
          className="absolute right-3 top-3 grid size-10 cursor-pointer place-items-center transition-colors duration-300 hover:text-deep motion-reduce:transition-none"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" className="w-5 fill-none stroke-current">
            <path d="M5 5l14 14M19 5L5 19" strokeWidth="1.4" />
          </svg>
        </button>

        <div className="relative aspect-[9/16] w-[190px] shrink-0 bg-light md:w-[270px]">
          {card ? (
            // A picture made in the browser, so a plain img (next/image can't optimise a blob)
            // eslint-disable-next-line @next/next/no-img-element
            <img src={card.url} alt="Your plan as a story card" className="size-full" />
          ) : (
            <p className="absolute inset-0 grid place-items-center px-6 text-center type-label text-dark-muted">
              {failed ? "The card could not be made here" : "Making your card"}
            </p>
          )}
        </div>

        <div className="text-center md:text-left">
          <p className="type-label text-dark-muted">Your plan, as a story</p>
          <h2 id="share-heading" className="mt-4 type-h3">
            Share your next four weeks
          </h2>
          <p className="mt-4 type-body">
            Post it to your story and tag @musemethod.agency. I love seeing
            what you have planned.
          </p>
          <div className="mt-8 flex flex-col items-center gap-5 md:items-start">
            {canShare ? (
              <>
                <Button onClick={share} disabled={!card} className="w-full md:w-auto">
                  Share to your story
                </Button>
                <button
                  type="button"
                  onClick={save}
                  disabled={!card}
                  className="cursor-pointer border-b border-gold pb-1 type-label transition-colors duration-300 hover:text-deep motion-reduce:transition-none"
                >
                  Or save the image
                </button>
              </>
            ) : (
              <Button onClick={save} disabled={!card} className="w-full disabled:cursor-wait disabled:opacity-60 md:w-auto">
                Save the image
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShareDialog;
