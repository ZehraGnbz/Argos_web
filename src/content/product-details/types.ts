// Content of a product detail page, one file per product in this folder.
// Texts come verbatim from the product's Word draft (TR and EN); keep engineering terms as written.

/** A titled table. Two-column rows are [label, value]; a row with an empty label is a single full-width item. */
export type DetailTable = {
    title: string;
    /** Column headings; only shown for tables with more than two columns. */
    columns?: string[];
    rows: string[][];
    /** Short line shown under the table (e.g. a connector note). */
    note?: string;
    /** Longer notes behind an "i" icon next to the title, shown on hover / tap. */
    info?: { title: string; paragraphs: string[] };
};

export type DetailList = { title: string; items: string[] };

/**
 * A feature card in the original site's layout: short title + description.
 * The title is the draft item's own label (for "label: value" items) or a phrase taken from the item;
 * text is the value or the full draft item. Very short items have a title only.
 */
export type FeatureItem = { title: string; text?: string };

/** Icon names for feature cards (see ProductPageClient for the icon set). */
export type FeatureIcon =
    | 'activity' | 'cpu' | 'ruler' | 'thermometer' | 'feather' | 'shieldCheck' | 'gauge' | 'radio'
    | 'shield' | 'plug' | 'zap' | 'settings' | 'coins' | 'globe' | 'batteryCharging' | 'refresh'
    | 'hardDrive' | 'fan' | 'recycle';

export type DetailText = {
    /** Small label above the product name (optional). */
    badge?: string;
    /** Product name as written in the draft, e.g. "ASL100" (no "ARGOS" prefix). */
    title: string;
    /** Line under the product name. */
    tagline: string;
    overviewTitle?: string;
    overview?: string[];
    /** Shown as cards ("Öne Çıkan Özellikler"), in the same order as ProductDetail.featureIcons. */
    features: { title: string; items: FeatureItem[] };
    /** Shown as cards; some drafts have two lists (application areas and applications). */
    applications?: DetailList[];
    /** Label/value tables and lists, shown in the technical specifications section in this order.
     *  A short table with column headings (e.g. a small pin-out) sits in the same row. */
    tables: DetailTable[];
    /** Tables with three or more columns (pin-outs, signal maps), shown full width. */
    wideTables?: DetailTable[];
    notes?: { title?: string; paragraphs: string[] }[];
    /** Heading for the drawing figure, if the draft has one (e.g. "Teknik Çizim"). */
    drawingTitle?: string;
};

export type DetailImage = { src: string; alt: { tr: string; en: string } };

export type ProductDetail = {
    /** Hero images; more than one turns into the tilt slider. */
    gallery: DetailImage[];
    /** Picture beside the overview text; defaults to the drawing, then the first gallery image. */
    overviewImage?: DetailImage;
    /** Technical drawing or block diagram shown in its own section. */
    drawing?: DetailImage;
    /** One icon per feature card, same order in both languages. */
    featureIcons: FeatureIcon[];
    tr: DetailText;
    en: DetailText;
};
