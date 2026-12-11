import { useEffect, useMemo, useState } from 'react';
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';
import { motion } from 'framer-motion';
import CountUp from 'react-countup';
import { Radar, RadarChart, PolarAngleAxis, PolarGrid, ResponsiveContainer } from 'recharts';
import Layout from '../components/Layout';
import CertificatePreviewModal from '../components/CertificatePreviewModal';
import { CERTIFICATES, getDistinction } from '../data/certificateData';

const STATUS_STYLES = {
  Earned: 'bg-emerald-100 text-emerald-700',
  'In Progress': 'bg-blue-100 text-blue-700',
  Locked: 'bg-slate-200 text-slate-600',
};

export default function CertificatesPage() {
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('All');
  const [domain, setDomain] = useState('All');
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 650);
    return () => window.clearTimeout(timer);
  }, []);

  const domains = ['All', ...new Set(CERTIFICATES.map((item) => item.skillDomain))];
  const filtered = useMemo(() => CERTIFICATES.filter((item) => {
    const matchesQuery = `${item.title} ${item.skillDomain} ${item.credentialId}`.toLowerCase().includes(query.toLowerCase());
    const matchesStatus = status === 'All' || item.status === status;
    const matchesDomain = domain === 'All' || item.skillDomain === domain;
    return matchesQuery && matchesStatus && matchesDomain;
  }), [query, status, domain]);

  const earned = CERTIFICATES.filter((item) => item.status === 'Earned');
  const radarData = useMemo(() => {
    const names = [...new Set(earned.flatMap((item) => item.competencies.map((competency) => competency.name)))];
    return names.slice(0, 7).map((name) => {
      const values = earned.flatMap((item) => item.competencies.filter((competency) => competency.name === name).map((competency) => competency.score));
      return { skill: name, level: values.length ? Math.round(values.reduce((sum, value) => sum + value, 0) / values.length) : 0 };
    });
  }, [earned]);

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0f62fe]">Credential Vault</p>
            <h1 className="mt-1 text-2xl font-semibold text-slate-800">Certificates & Competencies</h1>
            <p className="mt-1 text-slate-600">Track credentials, eligibility, verified skills, and achievements.</p>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {[['Earned', earned.length], ['In Progress', CERTIFICATES.filter((item) => item.status === 'In Progress').length], ['Locked', CERTIFICATES.filter((item) => item.status === 'Locked').length]].map(([label, count]) => (
              <div key={label} className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-center"><p className="text-xs text-slate-500">{label}</p><p className="mt-1 text-xl font-bold text-slate-900"><CountUp end={count} duration={0.8} /></p></div>
            ))}
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_340px]">
          <div className="space-y-4">
            <div className="grid gap-3 rounded-xl border border-slate-200 bg-white p-4 sm:grid-cols-[minmax(180px,1fr)_150px_190px]">
              <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search credential or skill…" className="rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100" />
              <select value={status} onChange={(event) => setStatus(event.target.value)} className="rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none"><option>All</option><option>Earned</option><option>In Progress</option><option>Locked</option></select>
              <select value={domain} onChange={(event) => setDomain(event.target.value)} className="rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none">{domains.map((item) => <option key={item}>{item}</option>)}</select>
            </div>

            {loading ? (
              <div className="grid gap-4 md:grid-cols-2">{[1, 2, 3, 4].map((item) => <div key={item} className="rounded-xl border border-slate-200 bg-white p-5"><Skeleton height={24} /><Skeleton height={16} width="70%" className="mt-3" /><Skeleton height={90} className="mt-5" /></div>)}</div>
            ) : filtered.length === 0 ? (
              <div className="rounded-xl border border-slate-200 bg-white p-12 text-center text-slate-600">No credentials match these filters.</div>
            ) : (
              <div className="grid gap-4 md:grid-cols-2">
                {filtered.map((certificate, index) => (
                  <motion.article key={certificate.credentialId} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.07 }} className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
                    <div className="h-1.5 bg-[#0f62fe]" />
                    <div className="p-5">
                      <div className="flex items-start justify-between gap-3"><span className={`rounded-full px-2.5 py-1 text-xs font-bold ${STATUS_STYLES[certificate.status]}`}>{certificate.status}</span>{certificate.status === 'Earned' && <span className="text-xs font-bold text-[#0d9488]">{getDistinction(certificate.score)}</span>}</div>
                      <h2 className="mt-4 text-lg font-semibold text-slate-900">{certificate.title}</h2>
                      <p className="mt-1 text-sm text-slate-600">{certificate.skillDomain} · {certificate.hours} hours</p>

                      {certificate.status === 'In Progress' && (
                        <div className="mt-5 space-y-3">
                          {[['Core modules completed', true], ['Capstone submitted', false], ['Minimum 80% final assessment', false]].map(([label, complete]) => (
                            <div key={label} className="flex items-center gap-2 text-xs"><span className={`grid h-5 w-5 place-items-center rounded-full ${complete ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-400'}`}>{complete ? '✓' : '•'}</span><span className={complete ? 'text-slate-700' : 'text-slate-500'}>{label}</span></div>
                          ))}
                          <div className="h-2 overflow-hidden rounded-full bg-slate-100"><motion.div initial={{ width: 0 }} animate={{ width: '74%' }} transition={{ duration: 1 }} className="h-full rounded-full bg-[#0f62fe]" /></div>
                        </div>
                      )}

                      {certificate.status === 'Earned' && <div className="mt-5 rounded-lg border border-slate-200 bg-slate-50 p-3"><p className="text-xs text-slate-500">Credential ID</p><p className="mt-1 font-mono text-xs font-semibold text-slate-700">{certificate.credentialId}</p></div>}
                      {certificate.status === 'Locked' && <p className="mt-5 rounded-lg bg-slate-50 p-3 text-xs text-slate-500">Complete the prerequisite learning path to unlock eligibility.</p>}

                      <button type="button" onClick={() => setSelected(certificate)} disabled={certificate.status === 'Locked'} className="mt-5 w-full rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-45">{certificate.status === 'Earned' ? 'Preview credential' : certificate.status === 'In Progress' ? 'View eligibility' : 'Locked'}</button>
                    </div>
                  </motion.article>
                ))}
              </div>
            )}
          </div>

          <aside className="h-fit rounded-xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-500">Competency Matrix</p>
            <h2 className="mt-1 text-lg font-semibold text-slate-900">Verified skill profile</h2>
            <div className="mt-3 h-[300px]">
              {radarData.length ? (
                <ResponsiveContainer width="100%" height="100%"><RadarChart data={radarData}><PolarGrid /><PolarAngleAxis dataKey="skill" tick={{ fontSize: 10 }} /><Radar dataKey="level" stroke="#0d9488" fill="#0d9488" fillOpacity={0.28} /></RadarChart></ResponsiveContainer>
              ) : <Skeleton height={280} />}
            </div>
            <div className="flex flex-wrap gap-2">{earned.flatMap((item) => item.competencies.map((skill) => skill.name)).filter((skill, index, all) => all.indexOf(skill) === index).slice(0, 10).map((skill) => <span key={skill} className="rounded-full bg-teal-50 px-2.5 py-1 text-xs font-medium text-teal-700">{skill}</span>)}</div>
          </aside>
        </div>
      </div>
      {selected && <CertificatePreviewModal certificate={selected} onClose={() => setSelected(null)} />}
    </Layout>
  );
}
