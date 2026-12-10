// Every business fact on the site lives here, so it only has to change in one place.

export const site = {
  name: 'Acre 123 RV Park',
  domain: 'https://acre123rvpark.com',
  phone: '830-583-5739',
  phoneHref: 'tel:+18305835739',
  // Opens the messages app with the park's number filled in. The message is left blank on purpose: a pre-typed
  // note (?body=) lands in the To box on some phones and breaks the text.
  textHref: 'sms:+18305835739',
  email: 'acre123rvpark@outlook.com',
  street: '711 Helena Rd',
  cityLine: 'Karnes City, TX 78118',
  directionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=711+Helena+Rd,+Karnes+City,+TX+78118',
  landmark: 'At the stoplight where Helena Rd meets Hwy 123',
  established: 2026,
  // FormSubmit sends each request to the park's inbox.
  // Published (read-only) CSV of the 'Availability' tab of the park's Google Sheet: columns Site, Status.
  availabilityCsv:
    'https://docs.google.com/spreadsheets/d/e/2PACX-1vTT1BaiOkhuvVpxB96g1aUNcrfHOQKEZWxmfrPmGo0lQ-EcaYSZVGFMfr2eEqxcicDBBW2kXsGdBMmh/pub?gid=0&single=true&output=csv',
  formAction: 'https://formsubmit.co/acre123rvpark@outlook.com',
  formNext: 'https://acre123rvpark.com/thanks/',
  formAutoresponse:
    'Your inquiry has been received and we will be in contact with you shortly!',
};

export const rates = {
  weekly: 185,
  monthly30: 450,
  monthly50: 480,
};

export type Amp = 30 | 50;

export interface Site {
  id: number;
  amp: Amp;
}

// Amperage for each site, as numbered on the park map.
export const sites: Site[] = [
  { id: 1, amp: 50 },
  { id: 2, amp: 30 },
  { id: 3, amp: 30 },
  { id: 4, amp: 50 },
  { id: 5, amp: 50 },
  { id: 6, amp: 50 },
  { id: 7, amp: 30 },
  { id: 8, amp: 30 },
  { id: 9, amp: 30 },
  { id: 10, amp: 50 },
];

// Real Google reviews, quoted exactly as written.
export const reviews = [
  {
    name: 'Nomad on wheels',
    stars: 5,
    text: 'I had a great experience staying here. The RV sites are spacious, quiet, and very well maintained, making it a comfortable place to relax. The property is kept clean, and everything is well taken care of. One thing that really stood out was the management. they’re friendly, professional, and respond quickly if you have any questions or need assistance. If you’re looking for a peaceful, well-run RV park with plenty of space, I would definitely recommend staying here.',
  },
  {
    name: 'Troy Peterson',
    stars: 5,
    text: 'Great little RV Park, feels like you’re on vacation',
  },
];
