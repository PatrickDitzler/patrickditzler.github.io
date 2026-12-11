// Work history, newest first. Shared between /about/ and any future /resume/ page.
// Facts come from the owner's LinkedIn profile and resume.
// Keep each entry to a few plain sentences. Do not add anything he has not written himself.
// "places" link to the company's own website when the address has been checked; leave
// "url" out when it has not. "text" may contain a link, so it is rendered as trusted HTML.

export interface PlaceLink {
  name: string;
  url?: string;
}

export interface HistoryEntry {
  years: string;
  role: string;
  places: PlaceLink[];
  text: string;
}

export const history: HistoryEntry[] = [
  {
    years: '2026 to now',
    role: 'Product director, core platform',
    places: [{ name: 'Red Rover', url: 'https://www.redroverk12.com/' }],
    text: 'Where I work now.',
  },
  {
    years: '2024 to 2026',
    role: 'Product manager',
    places: [{ name: 'Everway', url: 'https://www.everway.com/' }],
    text: 'Internal tools first, then identity and access, where I set the plan for one login across more than 20 products. I finished on the internal AI portfolio. I led six projects there, and stopped or declined four proposals that would have cost more than they returned.',
  },
  {
    years: '2019 to 2024',
    role: 'Business analyst, then manager',
    places: [{ name: 'Everway', url: 'https://www.everway.com/' }],
    text: 'I wrote requirements and designed screens for students, teachers and administrators. A calendar planning tool went from idea to launch in six months. Later I managed three analysts who covered seven products.',
  },
  {
    years: '2012 to 2019',
    role: 'Full stack developer',
    places: [
      // ProgressBook was bought by Frontline Education after he left; this is its page there.
      {
        name: 'ProgressBook',
        url: 'https://www.frontlineeducation.com/what-we-do/student-management/student-information-system/ohio-sis/',
      },
      { name: 'Banyan Technology', url: 'https://banyantechnology.com/' },
      { name: 'Everway', url: 'https://www.everway.com/' },
    ],
    text: "I started as a co-op at ProgressBook in 2012 and went full time in 2014. School software, then freight, then school software again. At ProgressBook I designed the first mobile app for its student information system. At Banyan I built the carrier integrations for comparing freight rates and booking shipments. On the side I built an internal banking portal for <a href='https://www.heritageibt.com/'>Heritage Bank</a> in Belize, as its only developer.",
  },
  {
    years: '2006 to 2014',
    role: 'IT technician, then project manager',
    places: [{ name: 'G&G Inc.', url: 'https://www.tccohio.com/ggedtech' }],
    text: 'IT and AV installs in more than 200 K-12 schools, with seasonal teams of up to eight. I went part time in 2012 while I moved into software.',
  },
];
