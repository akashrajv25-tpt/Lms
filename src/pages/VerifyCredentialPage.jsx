import { useEffect, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { QRCodeSVG } from 'qrcode.react';
import { motion } from 'framer-motion';
import { findCertificate, getDistinction } from '../data/certificateData';
import { getVerificationHash } from '../utils/credentials';

export default function VerifyCredentialPage() {
  const location = useLocation();
  const params = useParams();
  const credentialId = params.credentialId || location.pathname.split('/').filter(Boolean).pop();
  const certificate = findCertificate(credentialId);
  const [hash, setHash] = useState('Verifying audit trail…');

  useEffect(() => {
    if (certificate) getVerificationHash(certificate).then(setHash);
  }, [certificate]);

  if (!certificate) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 p-6">
        <div className="w-full max-w-lg rounded-2xl border border-red-200 bg-white p-8 text-center shadow-sm">
          <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-red-100 text-3xl">×</div>
          <h1 className="mt-5 text-2xl font-semibold text-slate-900">Credential not found</h1>
          <p className="mt-2 text-slate-600">No public credential matches <span className="font-mono">{credentialId}</span>.</p>
          <Link to="/login" className="mt-6 inline-block rounded-lg bg-slate-800 px-5 py-2.5 text-sm font-semibold text-white">Open LMS</Link>
        </div>
      </div>
    );
  }

  const isActive = certificate.badgeStatus === 'Verified Active';
  return (
    <div className="min-h-screen bg-slate-50 p-4 sm:p-8">
      <motion.main initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mx-auto max-w-4xl">
        <div className="mb-5 flex items-center justify-between">
          <Link to="/dashboard" className="text-xl font-bold text-slate-800">LMS Portal</Link>
          <span className={`rounded-full px-3 py-1.5 text-xs font-bold ${isActive ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-200 text-slate-600'}`}>{certificate.badgeStatus}</span>
        </div>

        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="grid md:grid-cols-[1fr_280px]">
            <div className="p-6 sm:p-8">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0f62fe]">Verified Credential</p>
              <h1 className="mt-3 text-3xl font-bold text-slate-900">{certificate.title}</h1>
              <p className="mt-2 text-slate-600">Issued to <strong>{certificate.learner}</strong></p>

              <div className="mt-7 grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl bg-slate-50 p-4"><p className="text-xs text-slate-500">Credential ID</p><p className="mt-1 font-mono text-sm font-bold text-slate-800">{certificate.credentialId}</p></div>
                <div className="rounded-xl bg-slate-50 p-4"><p className="text-xs text-slate-500">Honors</p><p className="mt-1 font-semibold text-slate-800">{getDistinction(certificate.score)}</p></div>
                <div className="rounded-xl bg-slate-50 p-4"><p className="text-xs text-slate-500">Issued</p><p className="mt-1 font-semibold text-slate-800">{certificate.issueDate}</p></div>
                <div className="rounded-xl bg-slate-50 p-4"><p className="text-xs text-slate-500">Expires</p><p className="mt-1 font-semibold text-slate-800">{certificate.expirationDate}</p></div>
              </div>

              <div className="mt-6">
                <p className="text-sm font-semibold text-slate-800">Competency breakdown</p>
                <div className="mt-3 space-y-3">
                  {certificate.competencies.map((item) => (
                    <div key={item.name}><div className="mb-1 flex justify-between text-xs"><span className="text-slate-600">{item.name}</span><strong>{item.score}%</strong></div><div className="h-2 overflow-hidden rounded-full bg-slate-100"><div className="h-full rounded-full bg-[#0d9488]" style={{ width: `${item.score}%` }} /></div></div>
                  ))}
                </div>
              </div>

              <div className="mt-7 rounded-xl border border-slate-200 p-4"><p className="text-xs font-bold uppercase text-slate-500">Issuer signature metadata</p><p className="mt-2 text-sm text-slate-700">IBM LMS Portal · Issued by {certificate.instructor}</p><p className="mt-2 break-all font-mono text-[10px] text-slate-500">SHA-256 {hash}</p></div>
            </div>

            <aside className="flex flex-col items-center justify-center border-t border-slate-200 bg-slate-50 p-8 md:border-l md:border-t-0">
              <QRCodeSVG value={window.location.href} size={150} level="M" />
              <p className="mt-4 text-center text-xs text-slate-500">Scan to re-open this public verification record.</p>
            </aside>
          </div>
        </section>
      </motion.main>
    </div>
  );
}
