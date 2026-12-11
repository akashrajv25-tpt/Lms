export const CERTIFICATES = [
  {
    credentialId: 'IBM-LMS-2026-4K7P-2M9X',
    courseId: 'react-fundamentals',
    title: 'React Fundamentals',
    instructor: 'Arjun Sharma',
    learner: 'Admin User',
    score: 92,
    status: 'Earned',
    badgeStatus: 'Verified Active',
    skillDomain: 'Frontend Engineering',
    issueDate: '2026-12-08',
    expirationDate: '2029-12-08',
    hours: 18,
    competencies: [
      { name: 'Components', score: 94 },
      { name: 'State', score: 91 },
      { name: 'Routing', score: 89 },
      { name: 'Testing', score: 86 },
      { name: 'Accessibility', score: 90 },
    ],
  },
  {
    credentialId: 'IBM-LMS-2026-8C3N-5V2R',
    courseId: 'web-development',
    title: 'Modern Web Development',
    instructor: 'Priya Nair',
    learner: 'Admin User',
    score: 88,
    status: 'Earned',
    badgeStatus: 'Verified Active',
    skillDomain: 'Full-Stack Development',
    issueDate: '2026-11-24',
    expirationDate: '2029-11-24',
    hours: 24,
    competencies: [
      { name: 'HTML/CSS', score: 92 },
      { name: 'JavaScript', score: 88 },
      { name: 'APIs', score: 90 },
      { name: 'Security', score: 82 },
      { name: 'Deployment', score: 87 },
    ],
  },
  {
    credentialId: 'IBM-LMS-2026-Q7M4-T8HX',
    courseId: 'cloud-foundations',
    title: 'Cloud Foundations',
    instructor: 'Maya Chen',
    learner: 'Admin User',
    score: 74,
    status: 'In Progress',
    badgeStatus: 'Pending',
    skillDomain: 'Cloud Computing',
    issueDate: null,
    expirationDate: null,
    hours: 16,
    competencies: [
      { name: 'Compute', score: 100 },
      { name: 'Storage', score: 100 },
      { name: 'Networking', score: 75 },
      { name: 'Capstone', score: 40 },
      { name: 'Final Assessment', score: 74 },
    ],
  },
  {
    credentialId: 'IBM-LMS-2026-D2K9-L6AA',
    courseId: 'data-engineering',
    title: 'Data Engineering Essentials',
    instructor: 'Noah Williams',
    learner: 'Admin User',
    score: 0,
    status: 'Locked',
    badgeStatus: 'Not Issued',
    skillDomain: 'Data & AI',
    issueDate: null,
    expirationDate: null,
    hours: 30,
    competencies: [],
  },
];

export function getDistinction(score) {
  if (score >= 90) return 'Distinction';
  if (score >= 80) return 'Merit';
  if (score >= 60) return 'Pass';
  return 'In Progress';
}

export function findCertificate(credentialId) {
  return CERTIFICATES.find((certificate) => certificate.credentialId === credentialId);
}
