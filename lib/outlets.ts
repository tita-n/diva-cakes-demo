export type Outlet = {
  name: string;
  street: string;
  area: string;
  region: "Lagos Mainland" | "Lagos Island" | "Outside Lagos";
  hours: string;
};

export const OUTLETS: Outlet[] = [
  { name: "Opebi (Head Office)", street: "63A Opebi Road, Salvation B/Stop, Ikeja", area: "Ikeja", region: "Lagos Mainland", hours: "Mon–Sat · 8am–6pm" },
  { name: "Gbagada", street: "26 Diya Street, Gbagada", area: "Gbagada", region: "Lagos Mainland", hours: "Mon–Sat · 8am–6pm" },
  { name: "Bariga", street: "308 Pedro Road, by Adedayo Street, Famous B/Stop, Bariga", area: "Bariga", region: "Lagos Mainland", hours: "Mon–Sat · 8am–6pm" },
  { name: "Berger", street: "81 Isheri Road, by Ojodu B/Stop, Berger", area: "Berger", region: "Lagos Mainland", hours: "Mon–Sat · 8am–6pm" },
  { name: "Ajao Estate", street: "Laundromat Building, 30 Asa Afariogun Street, opp. Access Bank, Ajao Estate", area: "Ajao Estate", region: "Lagos Mainland", hours: "Mon–Sat · 8am–6pm" },
  { name: "Akowonjo", street: "130 Akowonjo Road, Kwara B/Stop, opp. Victoria Continental, Egbeda", area: "Egbeda", region: "Lagos Mainland", hours: "Mon–Sat · 8am–6pm" },
  { name: "Ejigbo", street: "66 Egbe Road, close to Iyana-Ejigbo B/Stop, Ejigbo", area: "Ejigbo", region: "Lagos Mainland", hours: "Mon–Sat · 8am–6pm" },
  { name: "Abule Egba", street: "370 Lagos-Abeokuta Expy, by Abule-Egba Bridge", area: "Abule Egba", region: "Lagos Mainland", hours: "Mon–Sat · 8am–6pm" },
  { name: "Ago Palace", street: "39 Ago Palace Way, by Ali Dada B/Stop, Okota", area: "Okota", region: "Lagos Mainland", hours: "Mon–Sat · 8am–6pm" },
  { name: "Surulere", street: "6 Akerele Street, by Ogunlana Junction, Surulere", area: "Surulere", region: "Lagos Mainland", hours: "Mon–Sat · 8am–6pm" },
  { name: "Yaba", street: "285 Herbert Macaulay Way, Alagomeji-Yaba", area: "Yaba", region: "Lagos Mainland", hours: "Mon–Sat · 8am–6pm" },
  { name: "Ipaja", street: "1B Nurat Soetan Street, opp. Command Secondary School, Ipaja", area: "Ipaja", region: "Lagos Mainland", hours: "Mon–Sat · 8am–6pm" },
  { name: "Ogudu", street: "141 Ogudu Road, Ogudu", area: "Ogudu", region: "Lagos Mainland", hours: "Mon–Sat · 8am–8pm" },
  { name: "Amuwo Odofin", street: "319 Rabiu Babatunde Tinubu Road, beside Greenlife Hospitals, Amuwo Odofin Estate", area: "Festac", region: "Lagos Mainland", hours: "Mon–Sat · 8am–6pm" },
  { name: "Groove Mall", street: "22 Road, 2nd Avenue, opp. Market Square Exit, Festac Town", area: "Festac", region: "Lagos Mainland", hours: "Mon–Sat · 8am–6pm" },
  { name: "Ikorodu — Lagos Rd", street: "73 Lagos Road, by Aruna B/Stop, beside SLOT, Ikorodu", area: "Ikorodu", region: "Lagos Mainland", hours: "Mon–Sat · 8am–6pm" },
  { name: "Ikorodu — Ayangburen Rd", street: "74 Ayangburen Road, beside Central Mosque, Ikorodu", area: "Ikorodu", region: "Lagos Mainland", hours: "Mon–Sat · 8am–6pm" },
  { name: "Victoria Island", street: "234 Muri Okunola Street, adjacent DHL, Victoria Island", area: "Victoria Island", region: "Lagos Island", hours: "Mon–Sat · 8am–6pm" },
  { name: "Lekki — Fola Osibo Rd", street: "Shop 5, 29 Fola Osibo Road, Lekki Phase 1", area: "Lekki Phase 1", region: "Lagos Island", hours: "Mon–Sat · 8am–6pm" },
  { name: "Lekki — Adebayo Doherty Rd", street: "38A Adebayo Doherty Road, Lekki Phase 1", area: "Lekki Phase 1", region: "Lagos Island", hours: "Mon–Sat · 8am–6pm" },
  { name: "Osapa London", street: "KM 7, beside First Bank, Osapa London, Lekki-Epe Expressway", area: "Lekki-Epe", region: "Lagos Island", hours: "Mon–Sat · 8am–6pm" },
  { name: "Sangotedo", street: "Ozzidi's Mall, KM 46 Lekki-Epe Expressway, beside Gracias Motors, Sangotedo", area: "Sangotedo", region: "Lagos Island", hours: "Mon–Sat · 8am–6pm" },
  { name: "Ajah", street: "62 Addo Road, Ajah", area: "Ajah", region: "Lagos Island", hours: "Mon–Sat · 8am–6pm" },
  { name: "Satellite Town", street: "Christ In Me Plaza, 444 Old Ojo Road, Abule-Ado B/Stop, Satellite Town", area: "Satellite Town", region: "Lagos Island", hours: "Mon–Sat · 8am–6pm" },
  { name: "Port Harcourt — GRA", street: "9 Ezimgbu Road, GRA Phase 3, Port Harcourt", area: "Port Harcourt, Rivers", region: "Outside Lagos", hours: "Mon–Sat · 8am–6pm" },
  { name: "Port Harcourt — NTA/Ozuoba", street: "204 NTA/Ozuoba Road, opp. NNPC Filling Station, Port Harcourt", area: "Port Harcourt, Rivers", region: "Outside Lagos", hours: "Mon–Sat · 8am–6pm" },
  { name: "Magboro", street: "Excellent Crescent B/Stop, off Akeran Road, Magboro", area: "Magboro, Ogun", region: "Outside Lagos", hours: "Mon–Sat · 8am–6pm" },
  { name: "Uyo", street: "84 Uyo-Ikot Ekpene Road, Uyo", area: "Uyo, Akwa Ibom", region: "Outside Lagos", hours: "Mon–Sat · 8am–6pm" },
];
