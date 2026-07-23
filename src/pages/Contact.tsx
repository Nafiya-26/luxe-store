import { useState, type FormEvent } from 'react';
import { FiMail, FiMapPin, FiPhone } from 'react-icons/fi';
import { Button } from '@/components/ui/Button';
import { GlassCard } from '@/components/ui/GlassCard';
import { useToast } from '@/hooks/useToast';

export default function Contact() {
  const { showToast } = useToast();
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    showToast("Message sent! We'll get back to you soon.", 'success');
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <div className="container-luxe py-16">
      <h1 className="mb-10 text-3xl font-bold sm:text-4xl">Get in Touch</h1>

      <div className="grid gap-10 lg:grid-cols-[1fr_360px]">
        <form onSubmit={handleSubmit} className="glass space-y-4 rounded-2xl p-6">
          <input
            required
            placeholder="Your name"
            value={form.name}
            onChange={(event) => setForm({ ...form, name: event.target.value })}
            className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-900"
          />
          <input
            required
            type="email"
            placeholder="Your email"
            value={form.email}
            onChange={(event) => setForm({ ...form, email: event.target.value })}
            className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-900"
          />
          <textarea
            required
            rows={5}
            placeholder="Your message"
            value={form.message}
            onChange={(event) => setForm({ ...form, message: event.target.value })}
            className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-900"
          />
          <Button type="submit">Send Message</Button>
        </form>

        <div className="space-y-4">
          <GlassCard className="flex items-center gap-3 p-5">
            <FiMapPin className="text-purple-500" />
            <span className="text-sm">1 Innovation Way, San Francisco, CA</span>
          </GlassCard>
          <GlassCard className="flex items-center gap-3 p-5">
            <FiMail className="text-purple-500" />
            <span className="text-sm">support@luxestore.example</span>
          </GlassCard>
          <GlassCard className="flex items-center gap-3 p-5">
            <FiPhone className="text-purple-500" />
            <span className="text-sm">+1 (555) 123-4567</span>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}