export const mockCrimeData = [
  {
    id: 1,
    reportDate: '2026-03-15',
    caseNumber: 'CASE-2026-001',
    caseType: 'Stealing',
    severity: 'High',
    status: 'Open',
    location: '123 muhima, City Center',
    victimName: 'HABIMANA EMMEANUEL',
    victimPhone: '5551234567',
    victimEmail: 'habimanaemanuel@email.com',
    suspects: [
      { id: 1, name: 'NIYONKURU SILAS', age: 32, status: 'Active' }
    ],
    investigatingOfficer: 'Dushime emmanuel',
    description: 'Robbery at kigali store',
    evidence: [
      { id: 1, name: 'CCTV Footage', type: 'video/mp4', size: '250MB', url: '#' },
      { id: 2, name: 'Crime Scene Photo', type: 'image/jpeg', size: '5MB', url: '#' }
    ],
    timeline: [
      { date: '2026-03-15', event: 'Report Filed' },
      { date: '2026-03-16', event: 'Initial Investigation' }
    ],
    resolutionRate: 45
  },
  {
    id: 2,
    reportDate: '2026-03-10',
    caseNumber: 'CASE-2026-002',
    caseType: 'Fighting',
    severity: 'High',
    status: 'In Progress',
    location: '456 kigali Ave, Downtown',
    victimName: 'MUGISHA EMMANUEL',
    victimPhone: '0788176543',
    victimEmail: 'mugishaemmanuel@gmail.com',
    suspects: [
      { id: 2, name: 'MUGISHA EMMANUEL', age: 28, status: 'Active' },
      { id: 3, name: 'MUHIRWA ROBERT', age: 35, status: 'Inactive' },
       { id: 4, name: 'HORANAYEZU VIATEUR', age: 35, status: 'Arrested' }
    ],
    investigatingOfficer: 'Officer Maria Garcia',
    description: 'Assault in downtown area',
    evidence: [
      { id: 3, name: 'Witness Statement', type: 'application/pdf', size: '2MB', url: '#' }
    ],
    timeline: [
      { date: '2026-03-10', event: 'Report Filed' },
      { date: '2026-03-11', event: 'Witness Interviews' },
      { date: '2026-03-12', event: 'Evidence Collection' }
    ],
    resolutionRate: 60
  },
  {
    id: 3,
    reportDate: '2026-03-05',
    caseNumber: 'CASE-2026-003',
    caseType: 'Break-in',
    severity: 'Medium',
    status: 'Closed',
    location: '789 Pine Rd, Residential',
    victimName: 'MPANAYIMANA ESDRAS',
    victimPhone: '07832468135',
    victimEmail: 'mpanoyimana@email.com',
    suspects: [
      { id: 4, name: 'HAKUZA KEVIN', age: 41, status: 'Arrested' }
    ],
    investigatingOfficer: 'BIGIRIMANA EMMANUEL',
    description: 'Burglary of residential property',
    evidence: [
      { id: 4, name: 'Item Receipt', type: 'image/jpeg', size: '3MB', url: '#' }
    ],
    timeline: [
      { date: '2026-03-05', event: 'Report Filed' },
      { date: '2026-03-08', event: 'Suspect Arrested' },
      { date: '2026-03-10', event: 'Case Closed' }
    ],
    resolutionRate: 100
  },
  {
    id: 4,
    reportDate: '2026-02-28',
    caseNumber: 'CASE-2026-004',
    caseType: 'Scam',
    severity: 'Low',
    status: 'Under Review',
    location: 'Online',
    victimName: 'DUSHIME KENNY',
    victimPhone: '5553691472',
    victimEmail: 'dushimekennyemail.com',
    suspects: [
      { id: 5, name: 'DUSHIMIMAN ESTHER', age: 0, status: 'Unknown' }
    ],
    investigatingOfficer: 'Officer mugisha patrice',
    description: 'Online fraud case',
    evidence: [
      { id: 5, name: 'Email Evidence', type: 'application/pdf', size: '1MB', url: '#' }
    ],
    timeline: [
      { date: '2026-02-28', event: 'Report Filed' }
    ],
    resolutionRate: 30
  },
  {
    id: 5,
    reportDate: '2026-03-12',
    caseNumber: 'CASE-2026-005',
    caseType: 'Damage',
    severity: 'Low',
    status: 'Open',
    location: '321 nyandungu, Park',
    victimName: 'NIYO JEAN DE DIEU',
    victimPhone: '5554567890',
    victimEmail: 'nyandungu@city.gov',
    suspects: [],
    investigatingOfficer: 'Officer hakuza james',
    description: 'Vandalism of public property',
    evidence: [],
    timeline: [
      { date: '2026-03-12', event: 'Report Filed' }
    ],
    resolutionRate: 20
  }
];

export const generateCrimeStats = (data) => {
  const typeCount = {};
  data.forEach(crime => {
    typeCount[crime.caseType] = (typeCount[crime.caseType] || 0) + 1;
  });
  return Object.entries(typeCount).map(([name, value]) => ({ name, value }));
};

export const generateMonthlyCaseload = (data) => {
  return [
    { month: 'Jan', cases: 12 },
    { month: 'Feb', cases: 19 },
    { month: 'Mar', cases: 14 }
  ];
};

export const generateCrimeTrends = (data) => {
  return [
    { month: 'Week 1', incidents: 5 },
    { month: 'Week 2', incidents: 8 },
    { month: 'Week 3', incidents: 6 },
    { month: 'Week 4', incidents: 9 }
  ];
};

export const calculateResolutionRate = (data) => {
  const resolved = data.filter(c => c.status === 'Closed').length;
  return ((resolved / data.length) * 100).toFixed(1);
};
