/** Curated Flickr assets — each key maps to a distinct file to avoid cross-page repeats */

export const photos = {
  // Home
  hero: {
    src: "/photos/flickr-01.jpg",
    alt: "Childcare entrepreneur speaking at a Women in Childcare forum",
  },
  mission: {
    src: "/photos/flickr-21.jpg",
    alt: "Uthabiti Childcare Professionals celebrating together at a Women in Childcare forum",
  },
  bridge: {
    src: "/photos/flickr-37.jpg",
    alt: "Launch of the Status of Female Childcare Workers in Kenya report",
  },
  homeCta: {
    src: "/photos/flickr-23.jpg",
    alt: "Participants engaged in dialogue at an Uthabiti childcare convening",
  },

  // Foundation
  foundationHero: {
    src: "/photos/flickr-13.jpg",
    alt: "Speaker engaging participants at a community empowerment event",
  },
  foundationAbout: {
    src: "/photos/flickr-39.jpg",
    alt: "Community leaders and partners collaborating at a Foundation-related convening",
  },
  foundationCta: {
    src: "/photos/flickr-40.jpg",
    alt: "Group of partners and champions advancing childcare and community impact",
  },
  workforce: {
    src: "/photos/flickr-05.jpg",
    alt: "Frontline childcare worker and practitioner at a forum",
  },
  womenEmpowerment: {
    src: "/photos/flickr-04.jpg",
    alt: "Women leaders advancing childcare and economic empowerment",
  },
  communityFocus: {
    src: "/photos/flickr-02.jpg",
    alt: "Community participant contributing to a childcare convening",
  },
  financialInclusion: {
    src: "/photos/flickr-08.jpg",
    alt: "Participants collaborating on inclusive childcare solutions",
  },

  // Page heroes (unique per route)
  consultancyHero: {
    src: "/photos/flickr-18.jpg",
    alt: "Advisory and stakeholder engagement at an Uthabiti forum",
  },
  contactHero: {
    src: "/photos/flickr-19.jpg",
    alt: "Partners connecting during an Uthabiti networking moment",
  },
  donateHero: {
    src: "/photos/flickr-15.jpg",
    alt: "Community champions supporting quality childcare for all",
  },
  insightsHero: {
    src: "/photos/flickr-17.jpg",
    alt: "Learning and evidence sharing at an Uthabiti convening",
  },
  eventsHero: {
    src: "/photos/flickr-25.jpg",
    alt: "Delegates gathered for an Uthabiti Africa childcare event",
  },
};

/** Home “Our Work in Action” — six unique photos not reused on Foundation strips or secondary heroes */
export const workInAction = [
  {
    src: "/photos/flickr-16.jpg",
    alt: "Women in Childcare workshop discussion and peer learning",
    label: "Women’s Leadership",
    caption:
      "Building leadership and peer learning across the Women in Childcare network.",
  },
  {
    src: "/photos/flickr-28.jpg",
    alt: "Childcare practitioner speaking at a sector forum",
    label: "Practitioner Voice",
    caption:
      "Elevating childcare entrepreneurs and frontline workers in policy conversations.",
  },
  {
    src: "/photos/flickr-20.jpg",
    alt: "Partners networking and building collaborations at an event",
    label: "Partnerships",
    caption:
      "Forging partnerships that align governments, funders, and civil society.",
  },
  {
    src: "/photos/flickr-12.jpg",
    alt: "Childcare champions gathered at an Uthabiti convening",
    label: "Movement Building",
    caption:
      "Mobilising champions who advance quality, affordable childcare for all.",
  },
  {
    src: "/photos/flickr-14.jpg",
    alt: "Uthabiti representative addressing a community convening",
    label: "Community Engagement",
    caption:
      "Convening communities and stakeholders to drive local childcare solutions.",
  },
  {
    src: "/photos/flickr-11.jpg",
    alt: "Participant engaged during an Uthabiti Africa learning forum",
    label: "Learning & Convening",
    caption:
      "Hosting forums that turn evidence and practice into shared action.",
  },
];

/** Foundation impact strip — distinct from Home gallery and heroes */
export const foundationImpactStrip = [
  {
    src: "/photos/flickr-22.jpg",
    alt: "Delegates participating in an Uthabiti learning session",
  },
  {
    src: "/photos/flickr-24.jpg",
    alt: "Audience members engaged at a childcare systems forum",
  },
  {
    src: "/photos/flickr-29.jpg",
    alt: "Stakeholders collaborating during a plenary discussion",
  },
  {
    src: "/photos/flickr-30.jpg",
    alt: "Partners exchanging ideas at an Uthabiti convening",
  },
];

/** Events page photo strip — unique event moments */
export const eventsMoments = [
  {
    src: "/photos/flickr-31.jpg",
    alt: "Delegates at an Uthabiti Africa childcare convening",
  },
  {
    src: "/photos/flickr-33.jpg",
    alt: "Workshop participants collaborating during a session",
  },
  {
    src: "/photos/flickr-34.jpg",
    alt: "Speakers and partners on stage at a childcare forum",
  },
  {
    src: "/photos/flickr-38.jpg",
    alt: "Community and sector leaders gathered for collective action",
  },
];

/** @deprecated aliases kept for any older references */
export const photosLegacyAliases = {
  leadership: photos.foundationHero,
  community: photos.bridge,
  partnerships: workInAction[2],
  learning: workInAction[5],
  stakeholders: { src: "/photos/flickr-10.jpg", alt: "Stakeholders at a convening" },
};
