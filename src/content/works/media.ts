// src/content/works/media.ts
// Images of the Works pages, shared by both languages (taken from the Claude
// Design mockups, personal data already blurred: never swap them for other
// versions). Grouped by project, under public/assets/works

const dir = '/assets/works';

export const MEDIA = {
  questix: {
    app: `${dir}/questix-app.jpg`,
    card: `${dir}/questix/carte.jpg`,
    pages: `${dir}/questix/maquette-pages.jpg`,
    loot: `${dir}/questix/maquette-loot.jpg`,
    assets: `${dir}/questix/maquette-assets.jpg`,
    campaignSettings: `${dir}/questix/reglages-campagne.jpg`,
  },
  leclerc: {
    site: `${dir}/voyages-leclerc-site.jpg`,
    charter: `${dir}/leclerc-charte.jpg`,
    tools: `${dir}/leclerc-outils.jpg`,
    homeMay2024: `${dir}/voyages-leclerc/accueil-mai-2024.jpg`,
    homeToday: `${dir}/voyages-leclerc/accueil-aujourdhui.jpg`,
    posters: `${dir}/voyages-leclerc/affiches-flyers.jpg`,
    brochures: `${dir}/voyages-leclerc/brochures.jpg`,
    newsletters: `${dir}/voyages-leclerc/newsletters.jpg`,
    videoEdits: `${dir}/voyages-leclerc/montages-video.jpg`,
  },
  delaveine: {
    site: `${dir}/delaveine-site.jpg`,
    card: `${dir}/delaveine/carte.jpg`,
    newsletters: `${dir}/delaveine/newsletters-bannieres.jpg`,
    icons: `${dir}/delaveine/icones.jpg`,
    productPages: `${dir}/delaveine/fiches-produits.jpg`,
  },
  freelance: {
    dogfidelity: `${dir}/freelance/dogfidelity.jpg`,
  },
  majitv: {
    chatScreen: `${dir}/majitv/ecran-discussion.jpg`,
  },
  zigoh: {
    collections: `${dir}/zigoh/collections.jpg`,
  },
  vocajob: {
    moodboard: `${dir}/vocajob/planche-inspiration.jpg`,
  },
  identity: {
    card: `${dir}/identite.jpg`,
  },
  heroui: {
    docs: `${dir}/heroui-docs.jpg`,
  },
  foundry: {
    card: `${dir}/foundryvtt/carte.jpg`,
  },
  school: {
    awarenessCampaign: `${dir}/ecole/campagne-sensibilisation.jpg`,
  },
  all: {
    card: `${dir}/toutes-realisations.jpg`,
  },
} as const;
