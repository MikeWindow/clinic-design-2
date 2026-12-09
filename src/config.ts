export const clinic = {
  name: 'Singh Homeopathic Clinic',
  shortName: 'Singh Homeopathic',
  doctor: 'Dr. Devinder Singh',
  qualification: 'BHMS (Pb)',
  title: 'Homeopathic Physician',
  experience: '21 Years',
  phoneDisplay: '0161-2425853',
  phoneHref: 'tel:+911612425853',
  website: 'https://drdevindersingh.com',
  address: {
    line1: 'VRXQ+3G5, New Model Town,',
    line2: 'Near Maha Laxmi General Store, Kochar Market,',
    line3: 'Ludhiana, Punjab 141001, India',
    full: 'VRXQ+3G5, New Model Town, Near Maha Laxmi General Store, Kochar Market, Ludhiana, Punjab 141001, India',
    short: 'New Model Town, Kochar Market, Ludhiana.',
  },
  hours: {
    weekdays: 'Monday – Saturday',
    morning: '10:00 AM – 02:00 PM',
    evening: '05:00 PM – 08:00 PM',
    sunday: 'Closed',
    short: ['10 AM – 2 PM', '5 PM – 8 PM'],
  },
  maps: {
    embedUrl:
      'https://www.google.com/maps?q=VRXQ%2B3G5%2C%20New%20Model%20Town%2C%20Ludhiana%2C%20Punjab%20141001&output=embed',
    directionsUrl:
      'https://www.google.com/maps/search/?api=1&query=VRXQ%2B3G5%2C+New+Model+Town%2C+Ludhiana%2C+Punjab+141001',
    /**
     * Replace with the clinic's real Google Business Profile share URL when available.
     * Until then, the Maps search URL above is used as the "View on Google" destination.
     */
    profileUrl:
      'https://www.google.com/maps/search/?api=1&query=VRXQ%2B3G5%2C+New+Model+Town%2C+Ludhiana%2C+Punjab+141001',
  },
};

export type Config = typeof clinic;
