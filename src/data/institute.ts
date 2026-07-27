export interface Course {
  id: string;
  name: string;
  code: string;
  duration: string;
  description: string;
  highlights: string[];
  popular?: boolean;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  comment: string;
  avatarBg: string;
}

export interface Stat {
  label: string;
  value: string;
  subtext: string;
  suffix?: string;
}

export const INSTITUTE_DATA = {
  name: "Ousman Computer Institute",
  shortName: "Ousman Institute",
  tagline: "Yanam's Premier Tech & Computer Training Center",
  rating: 4.9,
  reviewsCount: 194,
  phone: "+91 81439 40005",
  rawPhone: "918143940005",
  hours: "6:00 AM – 8:00 PM (Mon - Sat)",
  address: "Thyagaraja St, Yanam, Puducherry 533464",
  mapQueryUrl: "https://www.google.com/maps/search/?api=1&query=OUSMAN%20COMPUTER%20INSTITUTE&query_place_id=ChIJE-6mEXUfODoRQzeGyWguxG8",
  embedMapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3820.730248232938!2d82.2155823!3d16.7388708!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a381f7511a6ee13%3A0xefc42e68c9863743!2sOUSMAN%20COMPUTER%20INSTITUTE!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin",
  
  stats: [
    { label: "Google Rating", value: "4.9", suffix: "★", subtext: "From 194 verified reviews" },
    { label: "Daily Timings", value: "6 AM - 8 PM", subtext: "Flexible batch choices" },
    { label: "Course Completion", value: "100%", subtext: "Practical hands-on lab" },
    { label: "Years Serving Yanam", value: "10+", subtext: "Trusted local education" },
  ] as Stat[],

  courses: [
    {
      id: "tally",
      name: "Tally Prime with GST",
      code: "OCI-101",
      duration: "2 Months",
      description: "Master modern accounting, inventory management, e-way bills, and GST filing with real company books.",
      highlights: ["GST Invoice Creation", "Payroll & Voucher Entry", "Practical Audit Projects"],
      popular: true
    },
    {
      id: "ms-office",
      name: "MS Office & Computer Basics",
      code: "OCI-102",
      duration: "3 Months",
      description: "Essential computer proficiency covering Word, Excel formulas, PowerPoint presentations, and internet productivity.",
      highlights: ["Advanced Excel Formulas", "Official Typing", "Internet & Email Safety"],
      popular: true
    },
    {
      id: "dca",
      name: "DCA (Diploma in Computer Applications)",
      code: "OCI-103",
      duration: "6 Months",
      description: "Complete foundational diploma covering hardware basics, operating systems, office automation, and database concepts.",
      highlights: ["Government Recognized Format", "Comprehensive Syllabus", "Job-Ready Skills"],
      popular: true
    },
    {
      id: "web-design",
      name: "Web Design & HTML/CSS",
      code: "OCI-104",
      duration: "3 Months",
      description: "Learn how modern websites work. Build responsive web pages with HTML5, CSS3, layout systems, and JavaScript.",
      highlights: ["Responsive UI Layouts", "Live Project Hosting", "CSS Animations"],
    },
    {
      id: "programming",
      name: "Programming Logic (Python / C / C++)",
      code: "OCI-105",
      duration: "3 Months",
      description: "Step-by-step introduction to coding logic, algorithms, functions, data structures, and problem-solving.",
      highlights: ["Logic Building Exercises", "Core Syntax Mastery", "Project Certificate"],
    },
    {
      id: "typing",
      name: "English & Regional Speed Typing",
      code: "OCI-106",
      duration: "1 Month",
      description: "Scientific touch typing methodology to achieve high accuracy and high words-per-minute speed for job exams.",
      highlights: ["Touch Typing Technique", "Speed Improvement Drills", "Live Test Simulations"],
    }
  ] as Course[],

  reviews: [
    {
      id: "rev-1",
      author: "K. Srinivas",
      rating: 5,
      date: "2 weeks ago",
      comment: "Best computer institute in Yanam for Tally Prime and MS Office. Ousman Sir explains every concept with real practical examples. Flexible batch timings helped me manage my college classes too!",
      avatarBg: "#3DD6C4"
    },
    {
      id: "rev-2",
      author: "Anusha M.",
      rating: 5,
      date: "1 month ago",
      comment: "Superb learning environment! I joined for the DCA diploma course. The practical computer lab experience is excellent, and each student gets individual computer time without sharing.",
      avatarBg: "#8B7CF6"
    },
    {
      id: "rev-3",
      author: "V. Rajesh",
      rating: 5,
      date: "2 months ago",
      comment: "Ousman Computer Institute is 100% genuine and dedicated. Highly skilled coaching for accounting and computer basics in Yanam. Got my certificate promptly after course completion.",
      avatarBg: "#34D399"
    },
    {
      id: "rev-4",
      author: "S. Durga Prasad",
      rating: 5,
      date: "3 months ago",
      comment: "4.9 stars well deserved! Very affordable fees compared to other institutes, with morning 6 AM batch option which is super helpful for working people.",
      avatarBg: "#F59E0B"
    }
  ] as Review[]
};
