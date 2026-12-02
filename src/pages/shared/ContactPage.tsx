import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Mail } from 'lucide-react';
import { AppShell } from '@/components/layout/AppShell';
import { ContextualHeader } from '@/components/layout/ContextualHeader';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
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
          <div className="flex flex-col gap-xs">
            <Label htmlFor="contact-name">Name</Label>
            <Input
              id="contact-name"
              type="text"
              placeholder="Your full name"
              {...register('name')}
            />
            {errors.name && (
              <span className="font-body text-body-sm text-error">{errors.name.message}</span>
            )}
          </div>

          <div className="flex flex-col gap-xs">
            <Label htmlFor="contact-email">Email</Label>
            <Input
              id="contact-email"
              type="email"
              placeholder="you@example.com"
              {...register('email')}
            />
            {errors.email && (
              <span className="font-body text-body-sm text-error">{errors.email.message}</span>
            )}
          </div>

          <div className="flex flex-col gap-xs">
            <Label htmlFor="contact-subject">Subject</Label>
            <Input
              id="contact-subject"
              type="text"
              placeholder="Music, School Visit, or Order"
              {...register('subject')}
            />
            {errors.subject && (
              <span className="font-body text-body-sm text-error">{errors.subject.message}</span>
            )}
          </div>

          <div className="flex flex-col gap-xs">
            <Label htmlFor="contact-message">Message</Label>
            <Textarea
              id="contact-message"
              rows={4}
              placeholder="How can we help?"
              {...register('message')}
            />
            {errors.message && (
              <span className="font-body text-body-sm text-error">{errors.message.message}</span>
            )}
          </div>

          <Button type="submit" className="w-full">
            Send Message
          </Button>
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
