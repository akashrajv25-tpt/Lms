export async function sha256(text) {
  const bytes = new TextEncoder().encode(text);
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(digest)).map((byte) => byte.toString(16).padStart(2, '0')).join('');
}

export async function getVerificationHash(certificate) {
  const payload = JSON.stringify({
    credentialId: certificate.credentialId,
    learner: certificate.learner,
    title: certificate.title,
    issueDate: certificate.issueDate,
    score: certificate.score,
  });
  return sha256(payload);
}

export function getVerificationUrl(credentialId) {
  return `${window.location.origin}/verify/${credentialId}`;
}

export function getLinkedInUrl(certificate) {
  const verificationUrl = getVerificationUrl(certificate.credentialId);
  const params = new URLSearchParams({
    startTask: 'CERTIFICATION_NAME',
    name: certificate.title,
    organizationName: 'IBM LMS Portal',
    issueYear: certificate.issueDate?.slice(0, 4) || '',
    issueMonth: String(Number(certificate.issueDate?.slice(5, 7)) || ''),
    credentialId: certificate.credentialId,
    credentialUrl: verificationUrl,
  });
  return `https://www.linkedin.com/profile/add?${params.toString()}`;
}
