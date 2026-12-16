import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  PageTitle, Card, CardTitle, SearchBox, FilterSelect, FilterBar, ShowingCount,
} from './DashboardUI';

const sections = [
  { id: 'Profile', keywords: 'profile settings full name email phone' },
  { id: 'Security', keywords: 'security settings current password new password confirm' },
  { id: 'Preferences', keywords: 'preferences dark mode email notifications sms alerts' },
];

const inputClass =
  'w-full h-11 px-4 border border-slate-700 rounded-lg text-base text-[#19334F] placeholder:text-slate-500 focus:outline-none focus:border-[#762F35] focus:ring-2 focus:ring-[#762F35]/20 sm:text-[15px]';
const labelClass = 'block text-[14px] font-medium text-[#4A3A31] mb-1.5';

export default function Settings() {
  const { t } = useTranslation('dashboard')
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
      setPasswordMsg('passwordRequired');
    } else if (passwords.next !== passwords.confirm) {
      setPasswordMsg('passwordMismatch');
    } else {
      setPasswordMsg('passwordUpdated');
      setPasswords({ current: '', next: '', confirm: '' });
    }
  };

  const prefRows = [
    { key: 'dark', label: 'darkMode' },
    { key: 'email', label: 'emailNotifications' },
    { key: 'sms', label: 'smsAlerts' },
  ];

  return (
    <div className="w-full pb-10">
      <PageTitle>{t('labels.Settings')}</PageTitle>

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
            <CardTitle className="mb-4">{t('labels.Profile Settings')}</CardTitle>
            <div className="space-y-4">
              <div>
                <label className={labelClass}>{t('labels.Full Name')}</label>
                <input type="text" placeholder={t('placeholders.Enter your full name')} value={profile.name}
                  onChange={(e) => setProfile({ ...profile, name: e.target.value })} className={inputClass} />
              </div>
              <div>
                <label className={labelClass}>{t('labels.Email')}</label>
                <input type="email" placeholder={t('placeholders.Enter your email')} value={profile.email}
                  onChange={(e) => setProfile({ ...profile, email: e.target.value })} className={inputClass} />
              </div>
              <div>
                <label className={labelClass}>{t('labels.Phone')}</label>
                <input type="text" placeholder="+974 1234 5678" value={profile.phone}
                  onChange={(e) => setProfile({ ...profile, phone: e.target.value })} className={inputClass} />
              </div>
              <div className="flex items-center gap-4">
                <button type="button" onClick={() => setProfileMsg('saved')}
                  className="bg-[#4A3226] hover:bg-[#3a281e] text-white text-[15px] font-medium h-11 px-5 rounded-lg shadow-sm hover:shadow-md transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#762F35]/60">
                  {t('labels.Save Changes')}
                </button>
                {profileMsg && <span className="text-[14px] text-green-700">{t(`messages.${profileMsg}`)}</span>}
              </div>
            </div>
          </Card>
        )}

        {/* SECURITY */}
        {show('Security') && (
          <Card>
            <CardTitle className="mb-4">{t('labels.Security Settings')}</CardTitle>
            <div className="space-y-4">
              <div>
                <label className={labelClass}>{t('labels.Current Password')}</label>
                <input type="password" placeholder={t('placeholders.Enter current password')} value={passwords.current}
                  onChange={(e) => setPasswords({ ...passwords, current: e.target.value })} className={inputClass} />
              </div>
              <div>
                <label className={labelClass}>{t('labels.New Password')}</label>
                <input type="password" placeholder={t('placeholders.Enter new password')} value={passwords.next}
                  onChange={(e) => setPasswords({ ...passwords, next: e.target.value })} className={inputClass} />
              </div>
              <div>
                <label className={labelClass}>{t('labels.Confirm New Password')}</label>
                <input type="password" placeholder={t('placeholders.Confirm new password')} value={passwords.confirm}
                  onChange={(e) => setPasswords({ ...passwords, confirm: e.target.value })} className={inputClass} />
              </div>
              <div className="flex items-center gap-4">
                <button type="button" onClick={savePassword}
                  className="bg-[#1F5CFF] hover:bg-[#1749CC] text-white text-[15px] font-medium h-11 px-5 rounded-lg shadow-sm hover:shadow-md transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#762F35]/60">
                  {t('labels.Update Password')}
                </button>
                {passwordMsg && (
                  <span className={`text-[14px] ${passwordMsg === 'passwordUpdated' ? 'text-green-700' : 'text-red-600'}`}>
                    {t(`messages.${passwordMsg}`)}
                  </span>
                )}
              </div>
            </div>
          </Card>
        )}

        {/* PREFERENCES */}
        {show('Preferences') && (
          <Card>
            <CardTitle className="mb-4">{t('labels.Preferences')}</CardTitle>
            <div className="space-y-4">
              {prefRows.map((p) => (
                <label key={p.key} className="flex items-center justify-between text-[15px] text-[#4A3A31] cursor-pointer">
                  {t(`preferences.${p.label}`)}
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
            <p className="text-center text-slate-500 text-[18px]">{t('messages.noSettings')}</p>
          </Card>
        )}
      </div>
    </div>
  );
}