import { useMemo } from 'react';
import { useAuth } from '../context/AuthContext';
import Layout from '../components/Layout';

const CERTIFICATE_COURSES = [
  { id: 'react-fundamentals', title: 'React Fundamentals', instructor: 'Arjun Sharma', completedAt: 'December 8, 2026', grade: '92%', hours: 18, accent: 'blue' },
  { id: 'web-development', title: 'Modern Web Development', instructor: 'Priya Nair', completedAt: 'November 24, 2026', grade: '88%', hours: 24, accent: 'emerald' },
];

function downloadCertificate(user, course) {
  const certificate = `<!doctype html>
<html><head><title>${course.title} Certificate</title>
<style>body{margin:0;font-family:Georgia,serif;background:#eef2f7;display:grid;place-items:center;min-height:100vh}.certificate{width:900px;height:620px;box-sizing:border-box;padding:70px;text-align:center;background:white;border:18px solid #1e3a5f;outline:3px solid #d4af37;outline-offset:-36px}.brand{color:#1e3a5f;font:700 24px Arial}.name{font-size:48px;margin:55px 0 16px}.course{font-size:34px;color:#1e3a5f}.details{margin-top:32px;color:#64748b;font:16px Arial}.signature{display:flex;justify-content:space-between;margin-top:75px;padding:0 70px;font:14px Arial}.line{border-top:1px solid #334155;width:220px;padding-top:8px}</style>
</head><body><div class="certificate"><div class="brand">LMS LEARNING PORTAL</div><p style="margin-top:55px;font-size:20px">Certificate of Completion</p><p>This certifies that</p><div class="name">${user.name}</div><p>has successfully completed</p><div class="course">${course.title}</div><div class="details">Grade: ${course.grade} &nbsp;•&nbsp; ${course.hours} learning hours &nbsp;•&nbsp; Completed ${course.completedAt}</div><div class="signature"><div><div class="line">Instructor Signature</div></div><div><div class="line">LMS Director</div></div></div></div></body></html>`;
  const blob = new Blob([certificate], { type: 'text/html' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${course.title.replace(/[^a-z0-9]+/gi, '-').replace(/(^-|-$)/g, '').toLowerCase()}-certificate.html`;
  link.click();
  URL.revokeObjectURL(url);
}

export default function CertificatesPage() {
  const { user } = useAuth();
  const recipient = useMemo(() => user?.name || 'LMS Student', [user]);

  const printCertificate = (course) => {
    const printWindow = window.open('', '_blank', 'width=1000,height=720');
    if (!printWindow) return;
    printWindow.document.write(`<!doctype html><html><head><title>${course.title} Certificate</title><style>@page{size:landscape;margin:0}*{box-sizing:border-box}body{margin:0;font-family:Georgia,serif}.certificate{width:100vw;height:100vh;padding:9vh 10vw;text-align:center;border:18px solid #1e3a5f;box-shadow:inset 0 0 0 3px #d4af37}.brand{color:#1e3a5f;font:700 24px Arial}.name{font-size:48px;margin:5vh 0 1vh}.course{font-size:34px;color:#1e3a5f}.details{margin-top:3vh;color:#64748b;font:16px Arial}.signature{display:flex;justify-content:space-between;margin:7vh 8vw 0}.line{border-top:1px solid #334155;width:220px;padding-top:8px;font:14px Arial}</style></head><body><div class="certificate"><div class="brand">LMS LEARNING PORTAL</div><p style="margin-top:5vh;font-size:20px">Certificate of Completion</p><p>This certifies that</p><div class="name">${recipient}</div><p>has successfully completed</p><div class="course">${course.title}</div><div class="details">Grade: ${course.grade} • ${course.hours} learning hours • Completed ${course.completedAt}</div><div class="signature"><div class="line">Instructor Signature</div><div class="line">LMS Director</div></div></div></body></html>`);
    printWindow.document.close();
    printWindow.focus();
    printWindow.onload = () => printWindow.print();
  };

  return (
    <Layout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-semibold text-slate-800">Certificates</h1>
          <p className="text-slate-600 mt-1">View, download, and print certificates for your completed courses.</p>
        </div>

        {CERTIFICATE_COURSES.length === 0 ? (
          <div className="bg-white rounded-xl border border-slate-200 p-12 text-center">
            <h2 className="font-semibold text-slate-800">No certificates yet</h2>
            <p className="text-slate-600 mt-2">Complete a course to earn your first certificate.</p>
          </div>
        ) : (
          <div className="grid gap-6 lg:grid-cols-2">
            {CERTIFICATE_COURSES.map((course) => (
              <article key={course.id} className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
                <div className="relative border-b border-slate-200 bg-slate-50 p-6">
                  <div className="mx-auto aspect-[1.5] max-w-[520px] rounded border-[8px] border-slate-700 bg-white p-5 text-center shadow-md outline outline-2 outline-offset-[-18px] outline-amber-400">
                    <p className="text-xs font-bold tracking-[0.2em] text-slate-700">LMS LEARNING PORTAL</p>
                    <p className="mt-5 text-xs uppercase text-slate-500">Certificate of Completion</p>
                    <p className="mt-4 text-xl font-serif text-slate-900">{recipient}</p>
                    <div className="mx-auto my-2 h-px w-32 bg-slate-300" />
                    <p className="mt-3 text-base font-semibold text-blue-900">{course.title}</p>
                    <p className="mt-3 text-xs text-slate-500">Grade {course.grade} · {course.hours} hours</p>
                  </div>
                </div>
                <div className="p-5">
                  <h2 className="text-lg font-semibold text-slate-800">{course.title}</h2>
                  <p className="mt-1 text-sm text-slate-600">Instructor: {course.instructor}</p>
                  <p className="text-sm text-slate-500">Completed {course.completedAt}</p>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <button type="button" onClick={() => downloadCertificate(user || { name: recipient }, course)} className="rounded-lg bg-slate-800 px-4 py-2 text-sm font-medium text-white hover:bg-slate-700">Download</button>
                    <button type="button" onClick={() => printCertificate(course)} className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">Print / Save PDF</button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}
