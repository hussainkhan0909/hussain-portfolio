import {useState} from 'react';
import Login from '../components/Login';
import Manager from '../components/Manager';
import {useData} from '../context/DataContext';

const cert = [['name','Name'], ['from','Institute'], ['date','Date']];

const tabs = {
  profile: [['name','Name'], ['title','Title'], ['summary','Summary','area'], ['email','Email'], ['phone','Phone'], ['location','Location'], ['github','GitHub'], ['linkedin','LinkedIn'], ['photo','About photo','image']],
  experience: [['role','Role'], ['place','Company'], ['date','Dates'], ['points','Points (one per line)','area'], ['tech','Technologies (comma)']],
  featured: [['title','Project name'], ['desc','Description','area'], ['tech','Technologies (comma)'], ['image','Image','image']],
  projects: [['title','Project name'], ['desc','Description','area'], ['tech','Technologies (comma)'], ['link','Link'], ['image','Project picture','image']],
  skills: [['group','Category'], ['items','Skills (comma)','area']],
  education: cert,
  certifications: cert,
};

export default function Admin() {
  const {ready} = useData();
  const [token, setToken] = useState(() => sessionStorage.getItem('token'));
  const [tab, setTab] = useState('profile');

  const signOut = () => {
    sessionStorage.removeItem('token');
    setToken(null);
  };

  if (!token) return <Login onLogin={setToken} />;
  if (!ready) return <p className="py-20 text-center">Data has not loaded. Check the API and refresh.</p>;

  return (
    <section className="py-10">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-3xl font-extrabold">Admin panel</h1>
        <button onClick={signOut} className="btn">Sign out</button>
      </div>

      <div className="mb-6 flex flex-wrap gap-2">
        {Object.keys(tabs).map(t => (
          <button key={t} onClick={() => setTab(t)}
            className={`rounded-full border border-brand px-4 py-2 text-sm font-semibold capitalize ${t === tab ? 'bg-brand text-white' : ''}`}>
            {t}
          </button>
        ))}
      </div>

      <Manager key={tab} type={tab} fields={tabs[tab]} />
    </section>
  );
}