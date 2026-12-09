/*
  Clearly SMP — central site configuration
  Update values here to change shared site details across every page.
*/
window.CLEARLY_CONFIG = {
  brand: {
    name: "Clearly SMP",
    tagline: "A world above the ordinary.",
    description: "Build your story in a community made for creativity, exploration, and unforgettable moments.",
    logo: "assets/clearly-smp-logo.webp",
    copyrightStart: 2026
  },
  servers: {
    java: { label: "Java Edition", address: "play.clearlysmp.fun" },
    bedrock: { label: "Bedrock Edition", address: "play.clearlysmp.fun", port: 3419 }
  },
  status: {
    // mcsrvstat.us supports Java and Bedrock status endpoints.
    javaApi: "https://api.mcsrvstat.us/3/play.clearlysmp.fun",
    bedrockApi: "https://api.mcsrvstat.us/ bedrock/3/play.clearlysmp.fun:3419".replace(" ", ""),
    refreshMs: 60000
  },
  links: {
    discord: "https://discord.gg/REPLACE-ME",
    store: "",
    map: ""
  },
  social: {
    // Add URLs when your community socials are ready.
    youtube: "",
    tiktok: "",
    instagram: ""
  },
  community: {
    // Optional display details. Set to a number when known; null hides it.
    maxPlayers: null,
    season: "Survival"
  }
};
