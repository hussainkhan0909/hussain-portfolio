import {latest} from './context/DataContext';
import fallback from './assets/about.jpg';

const SHOW_PHOTO = true;   // photo nahi chahiye to false kar dein
const MAX_PROJECTS = 5;    // resume mein kitne projects aayein

const BLUE = [29, 78, 216];
const DARK = [25, 28, 36];
const GREY = [95, 100, 112];
const L = 14, R = 196, W = R - L;

const clean = s => String(s || '').replace(/[–—]/g, '-').replace(/[’‘]/g, "'").replace(/[“”]/g, '"');
const list = s => String(s || '').split('\n').map(x => x.trim()).filter(Boolean);

// photo ko gol kaatna
async function roundPhoto(src) {
  const img = new Image();
  img.src = src;
  await img.decode();
  const c = document.createElement('canvas');
  c.width = c.height = 600;
  const g = c.getContext('2d');
  g.fillStyle = '#fff';
  g.fillRect(0, 0, 600, 600);
  g.arc(300, 300, 300, 0, Math.PI * 2);
  g.clip();
  const side = Math.min(img.width, img.height);
  g.drawImage(img, (img.width - side) / 2, 0, side, side, 0, 0, 600, 600);
  return c.toDataURL('image/jpeg', 0.92);
}

// k = size ka scale
function build(jsPDF, d, photo, k) {
  const doc = new jsPDF({unit: 'mm', format: 'a4'});
  const p = d.profile;
  let y = 18;

  const style = (size, bold = false, color = DARK) =>
    doc.setFont('helvetica', bold ? 'bold' : 'normal').setFontSize(size * k).setTextColor(...color);
  const lh = size => size * k * 0.43;

  const para = (value, {size = 9.5, bold = false, color = DARK, x = L, w = W, gap = 0.5} = {}) => {
    style(size, bold, color);
    doc.splitTextToSize(clean(value), w).forEach(line => {
      doc.text(line, x, y);
      y += lh(size);
    });
    y += gap * k;
  };

  // left par title, right par date
  const row = (title, date, size = 10) => {
    style(8.8, false, GREY);
    if (date) doc.text(clean(date), R, y, {align: 'right'});
    para(title, {size, bold: true, w: W - 38, gap: 0});
  };

  const heading = title => {
    y += 2.8 * k;
    style(11, true, BLUE);
    doc.text(title.toUpperCase(), L, y);
    y += 1.8 * k;
    doc.setDrawColor(...BLUE).setLineWidth(0.4).line(L, y, R, y);
    y += 4.6 * k;
  };

  // header
  const headerWidth = photo ? 148 : W;
  if (photo) doc.addImage(photo, 'JPEG', R - 28, 10, 28, 28);

  y = 19;
  style(26, true, BLUE);
  doc.text(clean(p.name), L, y);
  y += 7;
  para(p.title, {size: 10.5, bold: true, w: headerWidth, gap: 1});
  para([p.location, p.phone, p.email].filter(Boolean).join('   |   '), {size: 9, color: GREY, w: headerWidth});

  // clickable links
  let x = L;
  style(9, false, BLUE);
  [p.linkedin, p.github].filter(Boolean).forEach(link => {
    const label = clean(link.replace(/^https?:\/\//, ''));
    doc.textWithLink(label, x, y, {url: `https://${label}`});
    x += doc.getTextWidth(label) + 8;
  });
  y = Math.max(y + lh(9), photo ? 40 : 0);

  heading('Professional Summary');
  para(p.summary);

  heading('Technical Skills');
  d.skills.forEach(s => {
    const top = y;
    para(s.group, {size: 9.2, bold: true, w: 38, gap: 0});
    const labelEnd = y;
    y = top;
    para(s.items, {size: 9.2, x: L + 40, w: W - 40, gap: 0});
    y = Math.max(y, labelEnd) + 0.6 * k;
  });

  heading('Work Experience');
  d.experience.forEach(j => {
    row(j.role, j.date);
    para(j.place, {size: 9.2, color: BLUE, gap: 0.8});
    list(j.points).forEach(point => {
      style(9.2);
      doc.text('•', L + 1, y);
      para(point, {size: 9.2, x: L + 5, w: W - 5, gap: 0.3});
    });
    y += 1.5 * k;
  });

  heading('Projects');
  const others = d.projects.filter(o => !d.featured.some(f => f.title === o.title));
  [...d.featured, ...others].slice(0, MAX_PROJECTS).forEach(item => {
    para(item.title, {size: 9.8, bold: true, gap: 0});
    para(item.desc, {size: 9.2, gap: 0});
    para(item.tech, {size: 8.5, color: GREY, gap: 1.6});
  });

  heading('Education');
  d.education.forEach(e => {
    row(e.name, e.date, 9.6);
    para(e.from, {size: 9, color: GREY, gap: 1});
  });

  const certs = d.certifications.filter(c => !/upcoming/i.test(c.date));
  if (certs.length) {
    heading('Certifications');
    certs.forEach(c => {
      row(c.name, c.date, 9.4);
      para(c.from, {size: 9, color: GREY, gap: 0.8});
    });
  }

  return {doc, fits: y < 290};
}

// CV naye tab mein dikhana, Download button ke saath
export async function downloadResume(e) {
  e.preventDefault();

  // naya tab foran kholna zaroori hai, warna popup block ho jata hai
  const tab = window.open('', '_blank');
  if (tab) tab.document.body.textContent = 'Preparing CV...';

  const {jsPDF} = await import('jspdf');
  const d = latest;
  const photo = SHOW_PHOTO
    ? await roundPhoto(d.profile.photo || fallback).catch(() => null)
    : null;

  let k = 1.05;
  let result = build(jsPDF, d, photo, k);
  while (!result.fits && k > 0.6) {
    k -= 0.025;
    result = build(jsPDF, d, photo, k);
  }

  const fileName = `${d.profile.name.replace(/\s+/g, '_')}_Resume.pdf`;
  if (!tab) return result.doc.save(fileName); // popup block ho to seedha download

  const url = URL.createObjectURL(result.doc.output('blob'));
  const page = tab.document;
  page.title = `${d.profile.name} - Resume`;
  page.body.textContent = '';
  page.body.style.cssText = 'margin:0;height:100vh;display:flex;flex-direction:column;background:#14121c;font-family:sans-serif';

  const link = page.createElement('a');
  link.href = url;
  link.download = fileName;
  link.textContent = 'Download CV';
  link.style.cssText = 'align-self:flex-end;margin:10px 16px;padding:10px 22px;border-radius:8px;background:#6d4aff;color:#fff;font-weight:600;text-decoration:none';

  const viewer = page.createElement('iframe');
  viewer.src = url;
  viewer.title = 'Resume';
  viewer.style.cssText = 'flex:1;border:0;width:100%';

  page.body.append(link, viewer);
}