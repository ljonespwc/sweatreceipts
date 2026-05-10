"use client";

import { useState } from "react";
import { ArrowRight, FileText, Grid3X3, ImageIcon, Quote } from "lucide-react";
import CarouselBrowserFrame from "@/components/carousel-browser-frame";
import CarouselCardPicker from "@/components/carousel-card-picker";
import MockupModal from "@/components/mockup-modal";
import CaseStudyPage from "@/components/mockups/case-study-page";
import {
  coachFixture,
  jessFixture,
  wallClientsFixture,
} from "@/components/mockups/fixtures";
import QuoteCard, { quoteThemes } from "@/components/mockups/quote-card";
import ThemePicker from "@/components/mockups/theme-picker";
import TransformationCard, {
  cardThemes,
} from "@/components/mockups/transformation-card";
import WallOfLovePage from "@/components/mockups/wall-of-love-page";

const MOCKUP_SECTION_PAD_X = "clamp(20px, 5vw, 80px)";

type AssetPreview = {
  label: string;
  eyebrow: string;
  note: string;
  icon: typeof Quote;
  accentClass: string;
  preview: "quote" | "transformation" | "wall" | "case-study";
};

const assetPreviews: AssetPreview[] = [
  {
    label: "Quote card",
    eyebrow: "Social proof",
    note: "A polished pull quote for social posts, emails, and simple proof moments.",
    icon: Quote,
    accentClass: "bg-[oklch(96%_0.018_160)] text-[oklch(42%_0.12_160)]",
    preview: "quote",
  },
  {
    label: "Transformation card",
    eyebrow: "Visual result",
    note: "A before-and-after style asset with the outcome and proof details up front.",
    icon: ImageIcon,
    accentClass: "bg-[oklch(96%_0.035_82)] text-[oklch(45%_0.13_80)]",
    preview: "transformation",
  },
  {
    label: "Wall of love",
    eyebrow: "Proof library",
    note: "A result page that collects client wins and makes proof easier to browse.",
    icon: Grid3X3,
    accentClass: "bg-[oklch(94%_0.035_230)] text-[oklch(42%_0.13_230)]",
    preview: "wall",
  },
  {
    label: "Case study",
    eyebrow: "Deeper story",
    note: "A longer client story for prospects who need context before they trust.",
    icon: FileText,
    accentClass: "bg-primary-light text-primary",
    preview: "case-study",
  },
];

export default function ResultAssetPreviewGallery() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalIndex, setModalIndex] = useState(0);
  const [caseStudyThemeSlug, setCaseStudyThemeSlug] = useState("sage");
  const [wallThemeSlug, setWallThemeSlug] = useState("sage");
  const caseStudyTheme =
    cardThemes.find((theme) => theme.slug === caseStudyThemeSlug) ??
    cardThemes[0];
  const wallTheme =
    cardThemes.find((theme) => theme.slug === wallThemeSlug) ?? cardThemes[0];

  const modalContent = [
    <CarouselCardPicker
      key="modal-quote"
      mockup={QuoteCard}
      themes={quoteThemes}
      defaultSlug="sage"
      coach={coachFixture}
      client={jessFixture}
      caption="Instagram Square · 1080 × 1080"
    />,
    <CarouselCardPicker
      key="modal-card"
      mockup={TransformationCard}
      themes={cardThemes}
      defaultSlug="sage"
      coach={coachFixture}
      client={jessFixture}
      caption="Instagram Square · 1080 × 1080"
      labelSuffix="Demo photos"
    />,
    <div key="modal-wall">
      <CarouselBrowserFrame url="riverastrength.com/results" faviconText="R">
        <WallOfLovePage
          coach={coachFixture}
          clients={wallClientsFixture}
          theme={wallTheme}
        />
      </CarouselBrowserFrame>
      <div style={{ marginTop: 24 }}>
        <ThemePicker
          themes={cardThemes}
          selectedSlug={wallThemeSlug}
          onSelect={setWallThemeSlug}
          labelSuffix="Demo photo"
          sectionPaddingX={MOCKUP_SECTION_PAD_X}
        />
      </div>
    </div>,
    <div key="modal-study">
      <CarouselBrowserFrame
        url="riverastrength.com/success/jess-m"
        faviconText="R"
      >
        <CaseStudyPage
          coach={coachFixture}
          client={jessFixture}
          theme={caseStudyTheme}
        />
      </CarouselBrowserFrame>
      <div style={{ marginTop: 24 }}>
        <ThemePicker
          themes={cardThemes}
          selectedSlug={caseStudyThemeSlug}
          onSelect={setCaseStudyThemeSlug}
          labelSuffix="Demo photos"
          sectionPaddingX={MOCKUP_SECTION_PAD_X}
        />
      </div>
    </div>,
  ];

  function openModal(index: number) {
    setModalIndex(index);
    setModalOpen(true);
  }

  const modalSize =
    assetPreviews[modalIndex]?.preview === "wall" ||
    assetPreviews[modalIndex]?.preview === "case-study"
      ? "wide"
      : "default";

  return (
    <>
      <div className="grid gap-4 md:grid-cols-2">
        {assetPreviews.map((asset, index) => (
          <AssetTeaser
            key={asset.label}
            asset={asset}
            onClick={() => openModal(index)}
          />
        ))}
      </div>
      <MockupModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        size={modalSize}
      >
        {modalContent[modalIndex]}
      </MockupModal>
    </>
  );
}

function AssetTeaser({
  asset,
  onClick,
}: {
  asset: AssetPreview;
  onClick: () => void;
}) {
  const Icon = asset.icon;

  return (
    <button
      type="button"
      onClick={onClick}
      className="group overflow-hidden rounded-[8px] border border-border bg-bg text-left shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-[0_18px_48px_rgba(32,24,23,0.12)] focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/35 focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
    >
      <div className="bg-surface/70 p-4">
        <div
          className={`relative aspect-[16/10] overflow-hidden rounded-[8px] border border-border ${asset.accentClass}`}
        >
          <TeaserArtwork preview={asset.preview} />
        </div>
      </div>
      <div className="border-t border-border px-4 py-4">
        <div className="flex items-start gap-3">
          <span
            className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${asset.accentClass}`}
          >
            <Icon className="h-4 w-4" />
          </span>
          <div className="min-w-0">
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-primary">
              {asset.eyebrow}
            </p>
            <p className="mt-1 font-display text-xl font-bold text-text">
              {asset.label}
            </p>
            <p className="mt-1 text-sm leading-6 text-text-muted">
              {asset.note}
            </p>
            <p className="mt-3 inline-flex items-center gap-1.5 rounded-full text-sm font-bold text-primary transition-all duration-200 group-hover:gap-2.5 group-hover:bg-primary-light group-hover:px-3 group-hover:py-1 group-focus-visible:gap-2.5 group-focus-visible:bg-primary-light group-focus-visible:px-3 group-focus-visible:py-1">
              Preview example
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-focus-visible:translate-x-0.5" />
            </p>
          </div>
        </div>
      </div>
    </button>
  );
}

function TeaserArtwork({ preview }: { preview: AssetPreview["preview"] }) {
  if (preview === "quote") return <QuoteTeaser />;
  if (preview === "transformation") return <TransformationTeaser />;
  if (preview === "wall") return <WallTeaser />;
  return <CaseStudyTeaser />;
}

function QuoteTeaser() {
  return (
    <div className="relative h-full p-6">
      <span className="absolute -left-1 top-0 font-display text-[8rem] leading-none text-[oklch(48%_0.12_160/0.16)]">
        &ldquo;
      </span>
      <div className="relative ml-auto flex h-full max-w-[78%] flex-col justify-center">
        <div className="rounded-[8px] border border-white/80 bg-white/85 p-5 shadow-sm">
          <div className="h-3 w-24 rounded-full bg-[oklch(85%_0.05_160)]" />
          <div className="mt-4 h-5 w-full rounded-full bg-text/85" />
          <div className="mt-2 h-5 w-4/5 rounded-full bg-text/75" />
          <div className="mt-5 h-2 w-28 rounded-full bg-text-muted/30" />
        </div>
      </div>
    </div>
  );
}

function TransformationTeaser() {
  return (
    <div className="h-full p-5">
      <div className="grid h-full grid-cols-[0.9fr_1.1fr] gap-4">
        <div className="grid gap-3">
          <div className="rounded-[8px] border border-white/80 bg-white/80 p-2 shadow-sm">
            <div className="h-20 rounded-[6px] bg-[oklch(84%_0.025_80)]" />
          </div>
          <div className="rounded-[8px] border border-white/80 bg-white/80 p-2 shadow-sm">
            <div className="h-20 rounded-[6px] bg-[oklch(70%_0.04_80)]" />
          </div>
        </div>
        <div className="flex flex-col justify-center">
          <div className="h-7 w-24 rounded-full bg-text/85" />
          <div className="mt-4 h-4 w-full rounded-full bg-text/65" />
          <div className="mt-2 h-4 w-4/5 rounded-full bg-text/50" />
          <div className="mt-6 grid grid-cols-3 gap-2 rounded-[8px] border border-white/75 bg-white/75 p-3">
            <div className="h-9 rounded-[6px] bg-text/15" />
            <div className="h-9 rounded-[6px] bg-text/25" />
            <div className="h-9 rounded-[6px] bg-text/15" />
          </div>
        </div>
      </div>
    </div>
  );
}

function WallTeaser() {
  return (
    <div className="h-full p-5">
      <div className="h-full rounded-[8px] border border-white/70 bg-white/80 p-4 shadow-sm">
        <div className="flex items-center justify-between">
          <div className="h-5 w-28 rounded-full bg-text/80" />
          <div className="h-6 w-16 rounded-full bg-[oklch(92%_0.055_150)]" />
        </div>
        <div className="mt-5 grid grid-cols-3 gap-3">
          <div className="col-span-2 h-28 rounded-[8px] bg-[oklch(95%_0.018_150)]" />
          <div className="grid gap-3">
            <div className="h-[52px] rounded-[8px] bg-bg" />
            <div className="h-[52px] rounded-[8px] bg-bg" />
          </div>
        </div>
        <div className="mt-3 grid grid-cols-4 gap-2">
          <div className="h-10 rounded-[6px] bg-bg" />
          <div className="h-10 rounded-[6px] bg-bg" />
          <div className="h-10 rounded-[6px] bg-bg" />
          <div className="h-10 rounded-[6px] bg-bg" />
        </div>
      </div>
    </div>
  );
}

function CaseStudyTeaser() {
  return (
    <div className="h-full p-5">
      <div className="h-full rounded-[8px] border border-border bg-white shadow-sm">
        <div className="flex items-center gap-2 border-b border-border px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-primary" />
          <span className="h-2.5 w-2.5 rounded-full bg-[oklch(82%_0.12_85)]" />
          <span className="h-2.5 w-2.5 rounded-full bg-sage" />
        </div>
        <div className="grid grid-cols-[1fr_0.8fr] gap-4 p-4">
          <div>
            <div className="h-7 w-4/5 rounded-full bg-text/85" />
            <div className="mt-3 h-4 w-full rounded-full bg-text/25" />
            <div className="mt-2 h-4 w-5/6 rounded-full bg-text/20" />
            <div className="mt-5 rounded-[8px] border-l-4 border-l-[oklch(75%_0.12_80)] bg-[oklch(98%_0.035_95)] p-3">
              <div className="h-3 w-full rounded-full bg-text/45" />
              <div className="mt-2 h-3 w-2/3 rounded-full bg-text/30" />
            </div>
          </div>
          <div className="h-32 rounded-[8px] bg-primary-light" />
        </div>
      </div>
    </div>
  );
}
