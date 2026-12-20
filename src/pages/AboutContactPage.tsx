import React, { useState } from 'react';
import { Mail, MessageCircle, Phone, Send, ShieldCheck } from 'lucide-react';
import { apiFetch } from '../lib/api.ts';
import { buildContactLinks } from '../lib/contact.ts';
import type { UserProfile } from '../types/academy.ts';

interface AboutContactPageProps {
  settings: Record<string, string>;
  user: UserProfile | null;
}

export const AboutContactPage: React.FC<AboutContactPageProps> = ({ settings, user }) => {
  const [senderName, setSenderName] = useState(user?.fullName || '');
  const [senderEmail, setSenderEmail] = useState(user?.email || '');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  const contact = buildContactLinks(settings);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setStatusMsg(null);
    try {
      await apiFetch('/api/support', {
        method: 'POST',
        body: JSON.stringify({ senderName, senderEmail, subject, message }),
      });
      setStatusMsg({
        type: 'ok',
        text: 'پیام شما با موفقیت در پایگاه داده ثبت شد و تیم پشتیبانی آکادمی به‌زودی پاسخ می‌دهد.',
      });
      setSubject('');
      setMessage('');
    } catch (err) {
      setStatusMsg({
        type: 'err',
        text: err instanceof Error ? err.message : 'خطا در ارسال پیام',
      });
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl space-y-10 px-4 py-10 sm:px-6">
      <div className="glass-surface-strong grid items-center gap-8 rounded-3xl p-6 sm:p-10 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-8">
          <div className="text-xs font-semibold text-cyan-300">
            {settings['academy_name_en'] || 'PHARMACY TECHNICIAN EDUCATION ACADEMY'}
          </div>
          <h1 className="text-2xl font-extrabold text-white sm:text-3xl">
            درباره {settings['academy_name_fa'] || 'آکادمی آموزش تکنسین داروخانه'}
          </h1>
          <p className="text-sm leading-relaxed text-slate-200 sm:text-base">
            {settings['about_summary'] ||
              'آکادمی آموزش تکنسین داروخانه با تمرکز بر مهارت‌های واقعی داروخانه‌ای، آموزش استاندارد داروشناسی، خواندن نسخه‌های پزشکی و آمادگی کامل برای ورود به بازار کار طراحی شده است.'}
          </p>

          <div className="grid gap-3 pt-1 sm:grid-cols-2 lg:grid-cols-4">
            <a
              href={contact.telUrl}
              className="glass-card flex items-center gap-3 rounded-2xl p-3.5 transition-colors hover:border-cyan-300/40"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-500/20 text-cyan-300">
                <Phone className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <div className="text-[11px] text-slate-300">شماره مدیریت</div>
                <div className="truncate font-mono text-xs font-bold text-white" dir="ltr">
                  {contact.phoneDisplay}
                </div>
              </div>
            </a>

            <a
              href={contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card flex items-center gap-3 rounded-2xl p-3.5 transition-colors hover:border-emerald-400/50"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-300">
                <MessageCircle className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <div className="text-[11px] text-slate-300">واتس‌اپ مدیریت</div>
                <div className="truncate font-mono text-xs font-bold text-emerald-200" dir="ltr">
                  {contact.whatsappDisplay}
                </div>
              </div>
            </a>

            <a
              href={contact.telegramPhoneUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card flex items-center gap-3 rounded-2xl p-3.5 transition-colors hover:border-sky-400/50"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-500/20 text-sky-300">
                <Send className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <div className="text-[11px] text-slate-300">تلگرام مدیریت</div>
                <div className="truncate font-mono text-xs font-bold text-sky-200" dir="ltr">
                  {contact.telegramPhoneDisplay}
                </div>
              </div>
            </a>

            <a
              href={contact.telegramBotUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card flex items-center gap-3 rounded-2xl p-3.5 transition-colors hover:border-cyan-300/40"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-500/20 text-cyan-300">
                <Send className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <div className="text-[11px] text-slate-300">ربات فروش رسمی</div>
                <div className="truncate font-mono text-xs font-bold text-cyan-200" dir="ltr">
                  @{contact.botUsername}
                </div>
              </div>
            </a>
          </div>

          <div className="flex items-center gap-2 text-xs text-slate-300">
            <Mail className="h-4 w-4 text-cyan-300" />
            <span className="font-mono" dir="ltr">
              {contact.supportEmail}
            </span>
          </div>
        </div>

        <div className="flex justify-center lg:col-span-4">
          <img
            src={`${import.meta.env.BASE_URL}src/assets/images/academy_glass_emblem_1797601969925.jpg`}
            alt="نماد شیشه‌ای آکادمی"
            referrerPolicy="no-referrer"
            className="h-56 w-56 rounded-3xl border border-white/20 object-cover shadow-2xl"
          />
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        <div className="glass-surface space-y-5 rounded-3xl p-6 sm:p-8 lg:col-span-7">
          <h2 className="text-xl font-bold text-white">تماس با پشتیبانی و مشاوره آموزشی</h2>

          {statusMsg && (
            <div
              className={`rounded-xl border p-3.5 text-sm ${
                statusMsg.type === 'ok'
                  ? 'border-emerald-400/40 bg-emerald-500/15 text-emerald-100'
                  : 'border-rose-400/40 bg-rose-500/15 text-rose-100'
              }`}
            >
              {statusMsg.text}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-slate-300">نام و نام خانوادگی</label>
                <input
                  type="text"
                  required
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  className="glass-input w-full rounded-xl px-4 py-2.5 text-sm"
                  placeholder="مثلاً: زهرا احمدی"
                />
              </div>
              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-slate-300">ایمیل</label>
                <input
                  type="email"
                  required
                  dir="ltr"
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                  className="glass-input w-full rounded-xl px-4 py-2.5 text-sm"
                  placeholder="name@example.com"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-slate-300">موضوع پیام</label>
              <input
                type="text"
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="glass-input w-full rounded-xl px-4 py-2.5 text-sm"
                placeholder="سوال درباره دوره‌ها، آزمون یا پرداخت تلگرامی"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-slate-300">متن پیام</label>
              <textarea
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="glass-input w-full rounded-xl px-4 py-2.5 text-sm"
                placeholder="پیام خود را بنویسید..."
              />
            </div>

            <button
              type="submit"
              disabled={sending}
              className="glass-btn-primary rounded-xl px-6 py-3 text-sm font-bold"
            >
              {sending ? 'در حال ارسال...' : 'ارسال پیام به پشتیبانی'}
            </button>
          </form>
        </div>

        <div className="glass-card space-y-5 rounded-3xl p-6 sm:p-8 lg:col-span-5">
          <div className="flex items-center gap-2 text-cyan-300">
            <ShieldCheck className="h-5 w-5" />
            <h2 className="text-lg font-bold text-white">استاندارد کیفیت و امنیت آموزش</h2>
          </div>
          <p className="text-sm leading-relaxed text-slate-300">
            تمامی سرفصل‌های آموزشی آکادمی بر پایه منابع معتبر داروسازی و استانداردهای روز داروخانه‌های
            کشور تدوین شده‌اند. پس از ثبت‌نام و قبولی در آزمون آنلاین، گواهی‌نامه معتبر با کد رهگیری
            اختصاصی در پنل دانشجویی شما صادر می‌شود.
          </p>
          <div className="space-y-2 border-t border-white/10 pt-4 text-xs text-slate-300">
            <div>• پشتیبانی مستقیم برای سوالات درسی و پرداخت‌های ربات تلگرام</div>
            <div>• حفاظت از فایل‌های ویدئویی و جزوات اختصاصی دانشجویان</div>
            <div>• بروزرسانی مستمر بانک داروهای ژنریک و نسخه‌های تمرینی</div>
          </div>
        </div>
      </div>
    </div>
  );
};
