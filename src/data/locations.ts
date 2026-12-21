export type LabLocation = {
  id: string
  name: string
  address?: string
  coordinates?: {
    latitude: number
    longitude: number
  }
  mapQuery: string
  directionsUrl: string
  phone?: string
  verification: 'confirmed' | 'unverified'
}

export const labLocations: LabLocation[] = [
  {
    id: 'location-01',
    name: 'Akbarpur Main Lab',
    address:
      'Bhawani Complex Shop No.17, Near BJP Office, Civil Line Road, Akbarpur, Ambedkar Nagar',
    coordinates: { latitude: 26.442064, longitude: 82.555458 },
    mapQuery: '26.442064,82.555458',
    directionsUrl: 'https://maps.google.com/?q=26.442064,82.555458',
    phone: '9120369064',
    verification: 'confirmed',
  },
  {
    id: 'location-02',
    name: 'Balua Pokhara',
    coordinates: { latitude: 26.567553, longitude: 82.626564 },
    mapQuery: '26.567553,82.626564',
    directionsUrl: 'https://maps.google.com/?q=26.567553,82.626564',
    verification: 'unverified',
  },
  {
    id: 'location-03',
    name: 'Supplied location 03',
    coordinates: { latitude: 26.312597, longitude: 82.735138 },
    mapQuery: '26.312597,82.735138',
    directionsUrl: 'https://maps.google.com/?q=26.312597,82.735138',
    verification: 'unverified',
  },
  {
    id: 'location-04',
    name: 'Supplied location 04',
    coordinates: { latitude: 26.28126, longitude: 82.64257 },
    mapQuery: '26.281260,82.642570',
    directionsUrl: 'https://maps.google.com/?q=26.281260,82.642570',
    verification: 'unverified',
  },
  {
    id: 'location-05',
    name: 'Supplied location 05',
    coordinates: { latitude: 26.313446, longitude: 82.739281 },
    mapQuery: '26.313446,82.739281',
    directionsUrl: 'https://maps.google.com/?q=26.313446,82.739281',
    verification: 'unverified',
  },
  {
    id: 'location-06',
    name: 'Supplied location 06',
    coordinates: { latitude: 27.043648, longitude: 88.26722 },
    mapQuery: '27.043648,88.267220',
    directionsUrl: 'https://maps.google.com/?q=27.043648,88.267220',
    verification: 'unverified',
  },
  {
    id: 'location-07',
    name: 'Prithivi Chowk, Pokhara',
    mapQuery: 'Prithivi Chowk, Pokhara, Gandaki Province 33700, Nepal',
    directionsUrl: 'https://maps.app.goo.gl/5grXcTJonm8Zo1939?g_st=awb',
    verification: 'unverified',
  },
  {
    id: 'location-08',
    name: 'Caremark Hospital, Pokhara',
    mapQuery: 'Caremark Hospital, 6 Lakeside Road, Pokhara, Gandaki Province 33700, Nepal',
    directionsUrl: 'https://maps.app.goo.gl/RZdNyQobbB425onA8?g_st=awb',
    verification: 'unverified',
  },
  {
    id: 'location-09',
    name: 'Supplied location 09',
    coordinates: { latitude: 26.493946, longitude: 82.595535 },
    mapQuery: '26.493946,82.595535',
    directionsUrl: 'https://maps.google.com/?q=26.493946,82.595535',
    verification: 'unverified',
  },
  {
    id: 'location-10',
    name: 'Annawa Tiraha',
    coordinates: { latitude: 26.467943, longitude: 82.480927 },
    mapQuery: '26.467943,82.480927',
    directionsUrl: 'https://maps.google.com/?q=26.467943,82.480927',
    verification: 'unverified',
  },
  {
    id: 'location-11',
    name: 'Paree Pathology Centre, Tara Khurd',
    mapQuery: 'Paree Pathology Centre, Tara Khurd, Uttar Pradesh 224122',
    directionsUrl: 'https://maps.app.goo.gl/aQbdLhKH33afTiiP7',
    verification: 'unverified',
  },
  {
    id: 'location-12',
    name: 'Supplied location 12',
    coordinates: { latitude: 26.217058, longitude: 82.80484 },
    mapQuery: '26.217058,82.804840',
    directionsUrl: 'https://maps.google.com/?q=26.217058,82.804840',
    verification: 'unverified',
  },
  {
    id: 'location-13',
    name: 'Supplied location 13',
    coordinates: { latitude: 26.272972, longitude: 82.601845 },
    mapQuery: '26.272972,82.601845',
    directionsUrl: 'https://maps.google.com/?q=26.272972,82.601845',
    verification: 'unverified',
  },
  {
    id: 'location-14',
    name: 'Supplied location 14',
    coordinates: { latitude: 26.936766, longitude: 88.134285 },
    mapQuery: '26.936766,88.134285',
    directionsUrl: 'https://maps.google.com/?q=26.936766,88.134285',
    verification: 'unverified',
  },
  {
    id: 'location-15',
    name: 'Supplied location 15',
    coordinates: { latitude: 26.380405, longitude: 82.562546 },
    mapQuery: '26.380405,82.562546',
    directionsUrl: 'https://maps.google.com/?q=26.380405,82.562546',
    verification: 'unverified',
  },
  {
    id: 'location-16',
    name: 'New Prakash Path Lab',
    mapQuery: 'New Prakash Path Lab, Uttar Pradesh',
    directionsUrl: 'https://maps.app.goo.gl/mT2nbtwWbVJccUYL7?g_st=awb',
    verification: 'unverified',
  },
  {
    id: 'location-17',
    name: 'Shri Ganga Hospital, Deoria Bazaar',
    mapQuery:
      'Shri Ganga Hospital, near Giraiya Mod, Tenduai Khurd, Chakmolana, Uttar Pradesh 224137',
    directionsUrl: 'https://maps.app.goo.gl/zXp7XxZva1VLTPddA?g_st=awb',
    verification: 'unverified',
  },
  {
    id: 'location-18',
    name: 'Dev Pathology Lab, Dostpur',
    mapQuery: 'Dev Pathology Lab, Gausesinghpur Road, Dostpur, Uttar Pradesh 228131',
    directionsUrl: 'https://maps.app.goo.gl/rhzrWqX8DsrpqU7P6?g_st=awb',
    verification: 'unverified',
  },
]
