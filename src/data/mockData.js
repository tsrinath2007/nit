export const procedures = [
  { id: 'mri', name: 'MRI Scan', category: 'Diagnostics' },
  { id: 'bypass', name: 'Heart Bypass Surgery', category: 'Surgery' },
  { id: 'hip', name: 'Hip Replacement', category: 'Orthopedics' },
  { id: 'lasik', name: 'LASIK Eye Surgery', category: 'Opthalmology' },
  { id: 'dental-implants', name: 'Dental Implants', category: 'Dental' },
  { id: 'ivf', name: 'IVF Treatment', category: 'Fertility' }
];

export const hospitals = [
  {
    id: 1,
    name: "Cleveland Clinic",
    location: "Cleveland, USA",
    country: "USA",
    rating: 4.9,
    reviews: 1240,
    image: "/assets/hospital_1.png",
    specialties: ["Cardiology", "Neurology"],
    prices: {
      mri: 2500,
      bypass: 75000,
      hip: 40000,
      lasik: 4500,
      "dental-implants": 3500,
      ivf: 15000
    }
  },
  {
    id: 2,
    name: "Apollo Hospitals",
    location: "Chennai, India",
    country: "India",
    rating: 4.7,
    reviews: 3500,
    image: "/assets/hospital_2.png",
    specialties: ["Transplant", "Oncology"],
    prices: {
      mri: 150,
      bypass: 6500,
      hip: 7000,
      lasik: 1200,
      "dental-implants": 800,
      ivf: 3000
    }
  },
  {
    id: 3,
    name: "Gleneagles Hospital",
    location: "Singapore",
    country: "Singapore",
    rating: 4.8,
    reviews: 800,
    image: "/assets/hospital_3.png",
    specialties: ["Gastroenterology", "Heart"],
    prices: {
      mri: 800,
      bypass: 25000,
      hip: 18000,
      lasik: 3000,
      "dental-implants": 2500,
      ivf: 10000
    }
  },
  {
    id: 4,
    name: "Bumrungrad International",
    location: "Bangkok, Thailand",
    country: "Thailand",
    rating: 4.8,
    reviews: 2100,
    image: "https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&q=80&w=800",
    specialties: ["Multi-Specialty", "Wellness"],
    prices: {
      mri: 400,
      bypass: 12000,
      hip: 11000,
      lasik: 1800,
      "dental-implants": 1200,
      ivf: 5000
    }
  },
  {
    id: 5,
    name: "Charité - Universitätsmedizin",
    location: "Berlin, Germany",
    country: "Germany",
    rating: 4.6,
    reviews: 1500,
    image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=800",
    specialties: ["Research", "Surgery"],
    prices: {
      mri: 1200,
      bypass: 45000,
      hip: 25000,
      lasik: 3500,
      "dental-implants": 2000,
      ivf: 8000
    }
  }
];
