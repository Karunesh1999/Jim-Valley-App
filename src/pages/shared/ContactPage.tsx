import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Mail } from 'lucide-react';
import { AppShell } from '@/components/layout/AppShell';
import { ContextualHeader } from '@/components/layout/ContextualHeader';
import { useToast } from '@/contexts/ToastContext';

const contactSchema = z.object({
  name: z.string().min(2, 'Please enter your name'),
  email: z.string().email('Please enter a valid email address'),
  subject: z.string().min(2, 'Please enter a subject'),
  message: z.string().min(5, 'Please enter a message'),
});

type ContactValues = z.infer<typeof contactSchema>;

export function ContactPage() {
  const navigate = useNavigate();
  const { showToast } = useToast();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = (data: ContactValues) => {
    showToast('Message prepared');
    navigate('/shared/confirmation', {
      state: {
        summary: `Message from ${data.name} (${data.subject})`,
      },
    });
  };

  return (
    <AppShell
      surface="jim-valley"
      showBottomNav={false}
      customHeader={<ContextualHeader title="Contact" backLabel="Back" />}
    >
      <main className="flex-1 px-xl py-2xl pb-4xl flex flex-col gap-2xl">
        <section className="flex flex-col gap-xs">
          <h2 className="font-headline text-display-lg-mobile text-deep-charcoal">Get in Touch</h2>
          <p className="font-body text-body-md text-light-on-surface-variant">
            Questions about Jim Valley albums, live performances, or Rainbow Planet school visits?
          </p>
        </section>

        <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-lg">
          <label className="flex flex-col gap-xs">
            <span className="font-label text-label-md text-deep-charcoal">Name</span>
            <input
              type="text"
              placeholder="Your full name"
              {...register('name')}
              className="w-full rounded px-md py-md bg-warm-white border border-cream-border text-body-md text-deep-charcoal"
            />
            {errors.name && (
              <span className="font-body text-body-sm text-error">{errors.name.message}</span>
            )}
          </label>

          <label className="flex flex-col gap-xs">
            <span className="font-label text-label-md text-deep-charcoal">Email</span>
            <input
              type="email"
              placeholder="you@example.com"
              {...register('email')}
              className="w-full rounded px-md py-md bg-warm-white border border-cream-border text-body-md text-deep-charcoal"
            />
            {errors.email && (
              <span className="font-body text-body-sm text-error">{errors.email.message}</span>
            )}
          </label>

          <label className="flex flex-col gap-xs">
            <span className="font-label text-label-md text-deep-charcoal">Subject</span>
            <input
              type="text"
              placeholder="Music, School Visit, or Order"
              {...register('subject')}
              className="w-full rounded px-md py-md bg-warm-white border border-cream-border text-body-md text-deep-charcoal"
            />
            {errors.subject && (
              <span className="font-body text-body-sm text-error">{errors.subject.message}</span>
            )}
          </label>

          <label className="flex flex-col gap-xs">
            <span className="font-label text-label-md text-deep-charcoal">Message</span>
            <textarea
              rows={4}
              placeholder="How can we help?"
              {...register('message')}
              className="w-full rounded px-md py-md bg-warm-white border border-cream-border text-body-md text-deep-charcoal"
            />
            {errors.message && (
              <span className="font-body text-body-sm text-error">{errors.message.message}</span>
            )}
          </label>

          <button
            type="submit"
            className="w-full py-md px-xl rounded-full bg-deep-charcoal text-on-deep-charcoal font-label text-label-lg"
          >
            Send Message
          </button>
        </form>

        <section className="bg-warm-cream rounded-md border border-cream-border p-lg flex items-center gap-md">
          <Mail className="w-5 h-5 text-deep-charcoal shrink-0" aria-hidden="true" />
          <div>
            <p className="font-label text-label-sm text-light-on-surface-variant">Direct Email</p>
            <a
              href="mailto:JimValley@Comcast.net"
              className="font-body text-body-md text-deep-charcoal underline underline-offset-4"
            >
              JimValley@Comcast.net
            </a>
          </div>
        </section>
      </main>
    </AppShell>
  );
}
