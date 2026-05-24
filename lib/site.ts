export const siteConfig = {
  name: "Radha Computech Pvt. Ltd.",
  shortName: "Radha Computech",
  tagline: "Building Future Tech Leaders",
  description:
    "India's next generation AI & Tech learning platform. Industry-ready internships, AI training, and software solutions for the future.",
  url: "https://www.radhacomputech.com",
  ogImage: "/og.jpg",
  cin: "U85499BR2025PTC074291",
  founder: "Pradeep Kumar",
  address: {
    line1: "Chandni Chowk",
    city: "Sheikhpura",
    state: "Bihar",
    pincode: "811105",
    country: "India",
  },
  contact: {
    phone1: "+91 8789086401",
    phone2: "+91 8409676974",
    email: "radhacomputech4@gmail.com",
    whatsapp: "918789086401",
  },
  hours: {
    weekdays: "Monday – Friday: 9 AM – 6 PM",
    saturday: "Saturday: 10 AM – 4 PM",
    sunday: "Sunday: Closed",
  },
  social: {
    facebook: "https://facebook.com/radhacomputech",
    instagram: "https://instagram.com/radhacomputech",
    linkedin: "https://linkedin.com/company/radhacomputech",
    twitter: "https://twitter.com/radhacomputech",
    youtube: "https://youtube.com/@radhacomputech",
  },
  keywords: [
    "Best Computer Institute Sheikhpura",
    "AI Training Bihar",
    "Internship in Bihar",
    "Full Stack Training Bihar",
    "Website Development Sheikhpura",
    "AI Internship India",
    "Computer Education Bihar",
    "Radha Computech",
    "Pradeep Kumar Sheikhpura",
    "EdTech Bihar",
    "Software Development Bihar",
  ],
} as const;

export type SiteConfig = typeof siteConfig;
