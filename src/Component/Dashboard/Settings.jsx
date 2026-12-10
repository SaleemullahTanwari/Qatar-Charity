import React, { useState } from 'react';
import {
  PageTitle, Card, CardTitle, SearchBox, FilterSelect, FilterBar, ShowingCount,
} from './DashboardUI';

const sections = [
  { id: 'Profile', keywords: 'profile settings full name email phone' },
  { id: 'Security', keywords: 'security settings current password new password confirm' },
  { id: 'Preferences', keywords: 'preferences dark mode email notifications sms alerts' },
];

const inputClass =
  'w-full h-11 px-4 border border-slate-700 rounded-lg text-[15px] text-[#19334F] placeholder:text-slate-500 focus:outline-none focus:border-[#762F35] focus:ring-2 focus:ring-[#762F35]/20';
const labelClass = 'block text-[14px] font-medium text-[#4A3A31] mb-1.5';

export default function Settings() {
  const [search, setSearch] = useState('');
  const [section, setSection] = useState('All');

  const [profile, setProfile] = useState({ name: '', email: '', phone: '' });
  const [profileMsg, setProfileMsg] = useState('');

  const [passwords, setPasswords] = useState({ current: '', next: '', confirm: '' });
  const [passwordMsg, setPasswordMsg] = useState('');

  const [prefs, setPrefs] = useState({ dark: false, email: true, sms: false });

  const q = search.trim().toLowerCase();
  const visible = sections
    .filter(
      (s) =>
        (section === 'All' || s.id === section) &&
        (!q || s.keywords.includes(q))
    )
    .map((s) => s.id);
  const show = (id) => visible.includes(id);

  const savePassword = () => {
    if (!passwords.current || !passwords.next) {
      setPasswordMsg('Please fill in all password fields.');
    } else if (passwords.next !== passwords.confirm) {
      setPasswordMsg('New password and confirmation do not match.');
    } else {
      setPasswordMsg('Password updated.');
      setPasswords({ current: '', next: '', confirm: '' });
    }
  };

  const prefRows = [
    { key: 'dark', label: 'Enable Dark Mode' },
    { key: 'email', label: 'Email Notifications' },
    { key: 'sms', label: 'SMS Alerts' },
  ];

  return (
    <div className="w-full pb-10">
      <PageTitle>Settings</PageTitle>

      <div className="mb-5">
        <FilterBar>
          <SearchBox value={search} onChange={setSearch} placeholder="Search settings..." />
          <FilterSelect
            label="Section"
            value={section}
            onChange={setSection}
            options={['All', ...sections.map((s) => s.id)]}
          />
          <ShowingCount
            shown={visible.length}
            total={sections.length}
            className="md:ml-auto"
          />
        </FilterBar>
      </div>

      <div className="flex flex-col gap-5">
        {/* PROFILE */}
        {show('Profile') && (
          <Card>
            <CardTitle className="mb-4">Profile Settings</CardTitle>
            <div className="space-y-4">
              <div>
                <label className={labelClass}>Full Name</label>
                <input type="text" placeholder="Enter your full name" value={profile.name}
                  onChange={(e) => setProfile({ ...profile, name: e.target.value })} className={inputClass} />
              </div>
              <div>
                <label className={labelClass}>Email</label>
                <input type="email" placeholder="Enter your email" value={profile.email}
                  onChange={(e) => setProfile({ ...profile, email: e.target.value })} className={inputClass} />
              </div>
              <div>
                <label className={labelClass}>Phone</label>
                <input type="text" placeholder="+974 1234 5678" value={profile.phone}
                  onChange={(e) => setProfile({ ...profile, phone: e.target.value })} className={inputClass} />
              </div>
              <div className="flex items-center gap-4">
                <button type="button" onClick={() => setProfileMsg('Changes saved.')}
                  className="bg-[#4A3226] hover:bg-[#3a281e] text-white text-[15px] font-medium h-11 px-5 rounded-lg shadow-sm hover:shadow-md transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#762F35]/60">
                  Save Changes
                </button>
                {profileMsg && <span className="text-[14px] text-green-700">{profileMsg}</span>}
              </div>
            </div>
          </Card>
        )}

        {/* SECURITY */}
        {show('Security') && (
          <Card>
            <CardTitle className="mb-4">Security Settings</CardTitle>
            <div className="space-y-4">
              <div>
                <label className={labelClass}>Current Password</label>
                <input type="password" placeholder="Enter current password" value={passwords.current}
                  onChange={(e) => setPasswords({ ...passwords, current: e.target.value })} className={inputClass} />
              </div>
              <div>
                <label className={labelClass}>New Password</label>
                <input type="password" placeholder="Enter new password" value={passwords.next}
                  onChange={(e) => setPasswords({ ...passwords, next: e.target.value })} className={inputClass} />
              </div>
              <div>
                <label className={labelClass}>Confirm New Password</label>
                <input type="password" placeholder="Confirm new password" value={passwords.confirm}
                  onChange={(e) => setPasswords({ ...passwords, confirm: e.target.value })} className={inputClass} />
              </div>
              <div className="flex items-center gap-4">
                <button type="button" onClick={savePassword}
                  className="bg-[#1F5CFF] hover:bg-[#1749CC] text-white text-[15px] font-medium h-11 px-5 rounded-lg shadow-sm hover:shadow-md transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#762F35]/60">
                  Update Password
                </button>
                {passwordMsg && (
                  <span className={`text-[14px] ${passwordMsg === 'Password updated.' ? 'text-green-700' : 'text-red-600'}`}>
                    {passwordMsg}
                  </span>
                )}
              </div>
            </div>
          </Card>
        )}

        {/* PREFERENCES */}
        {show('Preferences') && (
          <Card>
            <CardTitle className="mb-4">Preferences</CardTitle>
            <div className="space-y-4">
              {prefRows.map((p) => (
                <label key={p.key} className="flex items-center justify-between text-[15px] text-[#4A3A31] cursor-pointer">
                  {p.label}
                  <input
                    type="checkbox"
                    checked={prefs[p.key]}
                    onChange={(e) => setPrefs({ ...prefs, [p.key]: e.target.checked })}
                    className="w-5 h-5 accent-[#1F5CFF] cursor-pointer"
                  />
                </label>
              ))}
            </div>
          </Card>
        )}

        {visible.length === 0 && (
          <Card>
            <p className="text-center text-slate-500 text-[18px]">No settings found.</p>
          </Card>
        )}
      </div>
    </div>
  );
}