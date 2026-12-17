export const school = {
  name: "SSS Vidhayalam",
  fullName: "S.S.S. Vidyalayam",
  tagline: "Knowledge, character and confidence — since 2011",
  established: 2011,
  email: "suryakala2304@gmail.com",
  queryGmail: "puripandaharshithavigna@gmail.com",
  phone: "8121161680",
  phoneHref: "tel:+918121161680",
  address: "D.No. 5-43, Gitam University, G. Yendada, Visakhapatnam, Andhra Pradesh 530045",
  mapQuery: "GITAM University, Yendada, Visakhapatnam, Andhra Pradesh 530045",
  hours: "Monday – Saturday, 8:30 AM – 4:00 PM",
} as const;

export const navLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/academics", label: "Academics" },
  { to: "/admissions", label: "Admissions" },
  { to: "/gallery", label: "Gallery" },
  { to: "/contact", label: "Contact" },
] as const;

export const stages = [
  {
    id: "pre-primary",
    name: "Pre-Primary",
    classes: "Nursery · LKG · UKG",
    ages: "Ages 3 – 5",
    summary:
      "A play-led beginning where children learn through rhymes, stories, art and guided activity in small, caring groups.",
    points: [
      "Activity-based phonics and number readiness",
      "Speech, rhyme and story time every day",
      "Fine motor skills through craft and clay",
      "Gentle routines that build independence",
    ],
  },
  {
    id: "primary",
    name: "Primary",
    classes: "Classes 1 – 5",
    ages: "Ages 6 – 10",
    summary:
      "Strong foundations in language, mathematics and science, supported by continuous assessment and regular parent feedback.",
    points: [
      "English, Telugu, Hindi, Maths, EVS & Computers",
      "Reading habit built through library periods",
      "Weekly art, music and physical education",
      "Remedial support for children who need it",
    ],
  },
  {
    id: "high-school",
    name: "High School",
    classes: "Classes 6 – 10",
    ages: "Ages 11 – 15",
    summary:
      "Focused academics with laboratory work, structured revision and board-exam preparation guided by experienced subject teachers.",
    points: [
      "Science, Maths, Social Studies & languages",
      "Physics, Chemistry and Biology practicals",
      "Unit tests, slip tests and pre-final exams",
      "Career guidance and study-skill sessions",
    ],
  },
] as const;
