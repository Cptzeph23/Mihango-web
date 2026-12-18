export const school = {
  name: "Mihang'o Junior & Senior High School",
  shortName: "Mihang'o",
  motto: "Fountain of Excellence",
  location: "Mihango, Nairobi, Kenya",
  plusCode: "PW9W+WG8",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=PW9W%2BWG8%2C+Nairobi",
  mapsEmbed:
    "https://maps.google.com/maps?q=PW9W%2BWG8%2C+Nairobi&z=17&hl=en&output=embed",
  poBox: "P.O. Box 104501 – 00101, Nairobi",
  phone: "+254 728 273597",
  phoneHref: "tel:+254728273597",
  email: "admin@mihangoschools.com",
  emailHref: "mailto:admin@mihangoschools.com",
  instagram: "https://www.instagram.com/mihangojuniorsenior/",
  tiktok: "https://www.tiktok.com/@mihango.junior.se",
  facebook: "https://www.facebook.com/profile.php?id=61594774046837",
  linkedin: "https://www.linkedin.com/in/mihang-o-junior-and-senior-school-undefined-70b963439",
  type: "Mixed day school",
  curriculum: "CBE, British (Pearson Edexcel) and 8-4-4",
  pearson: "Pearson Edexcel Accredited Centre",
};

export const phones = [
  { label: "Mobile", display: "+254 728 273597", href: "tel:+254728273597" },
  { label: "Office", display: "020 7842294", href: "tel:+254207842294" },
  { label: "Office", display: "020 7842295", href: "tel:+254207842295" },
] as const;

export const extras = {
  coding: "Coding",
  languages: ["French", "Arabic", "German"] as const,
  dini: ["Fiqh", "Hadith", "Qur'an"] as const,
  sports: ["Football", "Basketball", "Volleyball", "Skating", "Swimming", "Taekwondo"] as const,
  pathways: ["STEM", "Social Sciences", "Sports and Arts"] as const,
};

export const directorMessage = {
  title: "Word from the Director",
  role: "Director",
  photo: null as string | null,
  paragraphs: [
    "Welcome to our institution, where we believe that every student carries a unique potential waiting to be discovered, nurtured, and transformed into greatness.",
    "As the Director, my vision is to build more than a school. I want us to build a community where students feel valued, inspired, supported, and prepared to face the future with confidence. Education, to me, is not simply about passing examinations; it is about developing character, discovering purpose, building practical skills, and creating opportunities for a better future.",
    "Every day, we strive to raise the standards of our institution, support our dedicated team, and provide an environment where every learner has the opportunity to thrive. We believe in discipline, excellence, innovation, integrity, and above all, the belief that no student's potential should ever be limited by their circumstances.",
    "Our journey is driven by one simple commitment: to give every student the knowledge, confidence, and opportunity to become the best version of themselves. I invite you to join us on this journey as we continue to learn, grow, and build a brighter future together.",
  ],
  close: "Your dreams matter. Your potential matters. Your future matters.",
};

export const chiefPrincipalMessage = {
  title: "Word from the Chief Principal",
  role: "Chief Principal",
  photo: "/school/chief-principal-portrait.jpg",
  paragraphs: [
    "Welcome to Mihang'o Junior and Senior High School. Our academic philosophy is to provide quality, holistic education that nurtures intellectual curiosity and a passion for learning.",
    "We are committed to the all-rounded development of every student, academically, socially and morally. We value a strong partnership with parents because together we shape confident, responsible and globally minded learners.",
  ],
  close: "Together we shape the learner.",
};

export const principalMessage = {
  title: "Word from the Principal",
  role: "Principal",
  photo: "/school/principal-desk.jpg",
  paragraphs: [
    "Mihang'o Junior and Senior High School is a centre of excellence as embodied in our school motto, Fountain of Excellence. The school takes pride in putting valid career paths on the table, fully enabled by the curricula we offer: Pearson Edexcel IGCSE through A-Level, CBE, 8-4-4, and our Islamic programme.",
    "This, capitalised by the religious values and foundation the school is built on, prepares our students to fit well in the dynamic and demanding society we live in.",
  ],
  close: "Thank you and God bless you.",
};

export type NavChild = { label: string; href: string; hint?: string };

export type NavItem = {
  label: string;
  href: string;
  children?: NavChild[];
};

export const navigation: NavItem[] = [
  {
    label: "Our School",
    href: "/about",
    children: [
      { label: "About Mihang'o", href: "/about", hint: "History, mission and campus" },
      { label: "News & Notices", href: "/news", hint: "Latest from campus" },
      { label: "Book a Visit", href: "/visit", hint: "Come and see the campus" },
      { label: "Contact", href: "/contact", hint: "Phone, email and map" },
    ],
  },
  {
    label: "Education",
    href: "/education",
    children: [
      { label: "Education Overview", href: "/education", hint: "CBE, British and 8-4-4" },
      { label: "British Curriculum", href: "/british", hint: "Years 8–9, O-Level and A-Level" },
      { label: "Junior High", href: "/junior", hint: "CBE Grades 7–9 and British Years 8–9" },
      { label: "Senior High", href: "/senior", hint: "CBE Grades 10–12, O-Level and A-Level" },
      { label: "CBE Pathways", href: "/pathways", hint: "STEM, Social Sciences, Sports & Arts" },
      { label: "8-4-4", href: "/kcse", hint: "Form 3 and Form 4" },
      { label: "Dini & Languages", href: "/islamic", hint: "Fiqh, Hadith, Qur'an, French, Arabic, German" },
    ],
  },
  {
    label: "Administration",
    href: "/leadership",
  },
  {
    label: "School Life",
    href: "/school-life",
    children: [
      { label: "Life at Mihang'o", href: "/school-life", hint: "A typical day" },
      { label: "Sports", href: "/sports", hint: "Football, basketball, skating and more" },
      { label: "Photo Gallery", href: "/gallery", hint: "Campus in pictures" },
    ],
  },
  {
    label: "Admissions",
    href: "/admissions",
    children: [
      { label: "How to Apply", href: "/admissions", hint: "Steps, fees and uniform" },
      { label: "Enquire Now", href: "/enquire", hint: "Send an application enquiry" },
      { label: "Find us", href: "/admissions#map", hint: "Interactive map of the campus" },
    ],
  },
];

export const gallery = [
  { src: "/school/lab-practical-class.jpg", alt: "Science practical with teacher and learners", tag: "Science" },
  { src: "/school/lab-student-titration.jpg", alt: "Learner preparing a titration", tag: "Science" },
  { src: "/school/lab-students-burette.jpg", alt: "Learners filling a burette", tag: "Science" },
  { src: "/school/teachers.jpg", alt: "Members of the teaching staff", tag: "People" },
  { src: "/school/principal-desk.jpg", alt: "The Principal", tag: "People" },
  { src: "/school/chief-principal-portrait.jpg", alt: "The Chief Principal", tag: "People" },
  { src: "/school/hero-lab.jpg", alt: "Students in the science laboratory", tag: "Science" },
  { src: "/school/basketball.jpg", alt: "Basketball on the school court", tag: "Sports" },
  { src: "/school/football-play.jpg", alt: "Learners playing football on the astro-turf pitch", tag: "Sports" },
  { src: "/school/football-midfield.jpg", alt: "Football session on the school pitch", tag: "Sports" },
  { src: "/school/football-run.jpg", alt: "Learners running the length of the football pitch", tag: "Sports" },
  { src: "/school/football-sideline.jpg", alt: "The football pitch from the sideline benches", tag: "Sports" },
  { src: "/school/football-goal.jpg", alt: "Football at the goal on the school pitch", tag: "Sports" },
  { src: "/school/astro-pitch.jpg", alt: "The school astro-turf football pitch", tag: "Sports" },
  { src: "/school/volleyball.webp", alt: "Volleyball practice", tag: "Sports" },
  { src: "/school/computer-class.jpg", alt: "Learners in the computer laboratory", tag: "ICT" },
  { src: "/school/harvest-gate.jpg", alt: "Learners with a harvest of greens at the school gate", tag: "Garden" },
  { src: "/school/garden-harvest.jpg", alt: "Learners picking greens in the school garden", tag: "Garden" },
  { src: "/school/garden-kale.jpg", alt: "Tending kale in the school garden", tag: "Garden" },
  { src: "/school/classroom.webp", alt: "Learners raising hands in class", tag: "Classroom" },
  { src: "/school/computer.webp", alt: "Student in the computer laboratory", tag: "ICT" },
  { src: "/school/study.webp", alt: "Focused study in class", tag: "Classroom" },
  { src: "/school/portrait.webp", alt: "Learner during a lesson", tag: "Classroom" },
  { src: "/school/friends.webp", alt: "Friends on campus", tag: "Campus" },
  { src: "/school/building.webp", alt: "School building with motto mural", tag: "Campus" },
  { src: "/school/titration.jpg", alt: "Chemistry titration practical", tag: "Science" },
  { src: "/school/flask.jpg", alt: "Observing a reaction in a flask", tag: "Science" },
  { src: "/school/burette.jpg", alt: "Measuring with a burette", tag: "Science" },
  { src: "/school/teacher-smile.jpg", alt: "Teacher supporting a practical lesson", tag: "Science" },
  { src: "/school/lab-overview.jpg", alt: "Busy laboratory session", tag: "Science" },
  { src: "/school/lab-focus.jpg", alt: "Careful work at the bench", tag: "Science" },
  { src: "/school/briefing.jpg", alt: "Briefing before a practical", tag: "Science" },
  { src: "/school/student-pose.jpg", alt: "Learner during a science lesson", tag: "Science" },
  { src: "/school/pouring.jpg", alt: "Pouring a solution during an experiment", tag: "Science" },
  { src: "/school/lab-group.jpg", alt: "Collaborative laboratory work", tag: "Science" },
  { src: "/school/lab-team.jpg", alt: "Team discussion in the lab", tag: "Science" },
  { src: "/school/teacher-lab.jpg", alt: "Teacher circulating during practicals", tag: "Science" },
  { src: "/school/lab-write.jpg", alt: "Recording observations", tag: "Science" },
  { src: "/school/student-hood.jpg", alt: "Student preparing apparatus", tag: "Science" },
  { src: "/school/bench-girls.jpg", alt: "Learners at the laboratory bench", tag: "Science" },
];

export const news = [
  {
    title: "Harvest from the school garden",
    date: "September 2026",
    excerpt:
      "Learners picked sukuma wiki and kale from the campus garden, a practical lesson in food, care for the land, and working together.",
    image: "/school/harvest-gate.jpg",
  },
  {
    title: "Pearson Edexcel accredited centre",
    date: "August 2026",
    excerpt:
      "Mihang'o is a Pearson Edexcel accredited centre. The British pathway starts at Year 8: iLower in Years 8–9, O-Level in Years 10–11, and A-Level in Years 12–13.",
    image: "/school/study.webp",
  },
  {
    title: "Science practicals in full swing",
    date: "August 2026",
    excerpt:
      "Junior and Senior learners completed a week of chemistry and biology practicals, with titration, observation and lab-report writing at the centre of the programme.",
    image: "/school/titration.jpg",
  },
  {
    title: "Football on the astro turf",
    date: "July 2026",
    excerpt:
      "Football sits at the heart of games, with basketball, volleyball, skating, swimming and taekwondo alongside. Fitness, discipline and school spirit after class.",
    image: "/school/football-play.jpg",
  },
];
