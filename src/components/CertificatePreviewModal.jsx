import { useEffect, useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { motion } from 'framer-motion';
import { getDistinction } from '../data/certificateData';
import { getLinkedInUrl, getVerificationHash, getVerificationUrl } from '../utils/credentials';

export default function CertificatePreviewModal({ certificate, onClose }) {
  const [verificationHash, setVerificationHash] = useState('Generating…');

  useEffect(() => {
    if (!certificate?.credentialId) return;
    getVerificationHash(certificate).then(setVerificationHash);
  }, [certificate]);

  if (!certificate) return null;
  const isEarned = certificate.status === 'Earned';

  const printCertificate = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm" role="dialog" aria-modal="true">
      <motion.div initial={{ opacity: 0, scale: 0.96, y: 16 }} animate={{ opacity: 1, scale: 1, y: 0 }} className="max-h-[94vh] w-full max-w-5xl overflow-y-auto rounded-2xl bg-slate-100 p-4 shadow-2xl sm:p-6">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-700">Credential Preview</p>
            <h2 className="text-xl font-semibold text-slate-900">{certificate.title}</h2>
          </div>
          <button type="button" onClick={onClose} className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">Close</button>
        </div>

        <div id="certificate-print-area" className="relative mx-auto aspect-[1.414/1] w-full max-w-[900px] overflow-hidden border-[14px] border-[#0f62fe] bg-white p-[5%] text-center text-slate-900 shadow-xl">
          <div className="absolute inset-3 border-2 border-[#0d9488]" />
          <div className="relative z-10">
            <div className="text-lg font-black tracking-[0.16em] text-[#0f62fe] sm:text-2xl">IBM LMS PORTAL</div>
            <p className="mt-[8%] text-xs uppercase tracking-[0.24em] text-slate-500 sm:text-sm">Certificate of Completion</p>
            <p className="mt-3 text-sm text-slate-600">This certifies that</p>
            <div className="mt-2 font-serif text-2xl font-bold sm:text-5xl">{certificate.learner}</div>
            <div className="mx-auto my-3 h-px w-1/3 bg-slate-300" />
            <p className="text-sm text-slate-600">has successfully completed</p>
            <div className="mt-2 text-xl font-bold text-[#0f62fe] sm:text-3xl">{certificate.title}</div>
            <div className="mt-3 inline-flex rounded-full bg-teal-50 px-3 py-1 text-xs font-bold text-[#0d9488] sm:text-sm">
              {isEarned ? getDistinction(certificate.score) : 'Eligibility in Progress'}
              {isEarned ? ` · ${certificate.score}%` : ''}
            </div>

            <div className="mt-[8%] grid grid-cols-[1fr_auto_1fr] items-end gap-4 px-[4%] text-left">
              <div>
                <div className="border-t border-slate-700 pt-2 text-xs font-semibold">{certificate.instructor}</div>
                <div className="text-[10px] text-slate-500">Instructor</div>
              </div>
              <div className="text-center">
                {isEarned && <QRCodeSVG value={getVerificationUrl(certificate.credentialId)} size={82} level="M" />}
                <p className="mt-1 max-w-[150px] text-[8px] font-medium text-slate-500">{certificate.credentialId}</p>
              </div>
              <div className="text-right">
                <div className="border-t border-slate-700 pt-2 text-xs font-semibold">{certificate.issueDate || 'Pending issue'}</div>
                <div className="text-[10px] text-slate-500">Issue date</div>
              </div>
            </div>
          </div>
        </div>

        {isEarned && (
          <div className="mt-4 grid gap-3 sm:grid-cols-[1fr_auto]">
            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Credential audit trail</p>
              <p className="mt-1 break-all font-mono text-[11px] text-slate-700">SHA-256: {verificationHash}</p>
            </div>
            <div className="flex flex-wrap items-end gap-2">
              <button type="button" onClick={printCertificate} className="rounded-lg bg-[#0f62fe] px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700">Print / Save PDF</button>
              <a href={getLinkedInUrl(certificate)} target="_blank" rel="noreferrer" className="rounded-lg border border-[#0a66c2] px-4 py-2.5 text-sm font-semibold text-[#0a66c2] hover:bg-blue-50">Add to LinkedIn</a>
              <a href={`/verify/${certificate.credentialId}`} target="_blank" rel="noreferrer" className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50">Public Verification</a>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}
