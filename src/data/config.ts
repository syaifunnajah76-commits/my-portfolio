const config = {
  title: "Syaifunnajah | Junior Developer",
  description: {
    long: "Portfolio of Syaifunnajah, a Junior Developer specializing in Web Development, Mobile Apps, IoT Prototyping, Graphic Design, and Video Editing.",
    short:
      "Discover the portfolio of Syaifunnajah, creating interactive web, mobile, IoT solutions, graphic designs, and video edits.",
  },
  keywords: [
    "Syaifunnajah",
    "Junior Developer",
    "portfolio",
    "web development",
    "mobile developer",
    "IoT developer",
    "ESP32",
    "Vue.js",
    "Laravel",
    "Tailwind CSS",
    "Kotlin",
    "graphic designer",
    "video editing",
    "3D portfolio",
  ],
  author: "Syaifunnajah",
  // hero line; reused as Person.description + llms.txt summary
  tagline: "Junior Developer | Mobile & IoT Developer | Designer | Video Editor",
  email: "syaifunnajah76@gmail.com",
  site: "https://syaifunnajah.vercel.app",

  // for github stars button
  githubUsername: "syaifunnajah76-commits",
  githubRepo: "3d-portfolio",

  get ogImg() {
    return this.site + "/assets/seo/og-image.png";
  },
  portfoliosHere: "https://github.com/syaifunnajah76-commits",
  social: {
    twitter: "https://www.threads.com/@saeeeeppp",
    linkedin: "https://www.linkedin.com/in/syaifun-najah-8a4489373",
    instagram: "https://www.instagram.com/syaifun_najah",
    facebook: "https://www.facebook.com/share/1DywJfxREG/",
    github: "https://github.com/syaifunnajah76-commits",
    threads: "https://www.threads.com/@saeeeeppp",
    tiktok: "https://www.tiktok.com/@syaifunnjah",
  },
};
export { config };