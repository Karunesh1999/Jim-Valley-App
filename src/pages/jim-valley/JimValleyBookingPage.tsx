import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { AppShell } from '@/components/layout/AppShell';
import { useToast } from '@/contexts/ToastContext';

const bookingSchema = z.object({
  name: z.string().min(2, 'Please enter your name'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().optional(),
  eventType: z.string().min(1),
  eventDate: z.string().optional(),
  audience: z.string().optional(),
  venue: z.string().optional(),
  message: z.string().optional(),
});

type BookingValues = z.infer<typeof bookingSchema>;

export function JimValleyBookingPage() {
  const navigate = useNavigate();
  const { showToast } = useToast();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<BookingValues>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      eventType: 'Jim Valley Solo Acoustic',
    },
  });

  const onSubmit = (data: BookingValues) => {
    showToast('Booking enquiry prepared');
    navigate('/shared/confirmation', {
      state: {
        type: 'booking',
        brand: 'jim-valley',
        summary: `${data.eventType} inquiry for ${data.name}`,
      },
    });
  };

  return (
    <AppShell surface="jim-valley">
      <main className="flex-1 px-xl py-2xl pb-4xl flex flex-col gap-2xl">
        <section className="flex flex-col gap-xs">
          <h1 className="font-headline text-display-lg-mobile text-deep-charcoal">Live Booking</h1>
          <p className="font-body text-body-md text-light-on-surface-variant">
            Inquire for solo acoustic concerts, house concerts, or full-band shows with the Jim Valley Project.
          </p>
        </section>

        {/* Booking Form */}
        <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-lg">
          <label className="flex flex-col gap-xs">
            <span className="font-label text-label-md text-deep-charcoal">Your Name</span>
            <input
              type="text"
              placeholder="Full name"
              {...register('name')}
              className="w-full rounded px-md py-md bg-warm-white border border-cream-border text-body-md text-deep-charcoal placeholder:text-light-on-surface-variant focus:outline-none focus:border-deep-charcoal"
            />
            {errors.name && (
              <span className="font-body text-body-sm text-error">{errors.name.message}</span>
            )}
          </label>

          <div className="grid grid-cols-2 gap-md">
            <label className="flex flex-col gap-xs">
              <span className="font-label text-label-md text-deep-charcoal">Email</span>
              <input
                type="email"
                placeholder="you@example.com"
                {...register('email')}
                className="w-full rounded px-md py-md bg-warm-white border border-cream-border text-body-md text-deep-charcoal placeholder:text-light-on-surface-variant focus:outline-none focus:border-deep-charcoal"
              />
              {errors.email && (
                <span className="font-body text-body-sm text-error">{errors.email.message}</span>
              )}
            </label>
            <label className="flex flex-col gap-xs">
              <span className="font-label text-label-md text-deep-charcoal">Phone</span>
              <input
                type="tel"
                placeholder="(253) 555-0192"
                {...register('phone')}
                className="w-full rounded px-md py-md bg-warm-white border border-cream-border text-body-md text-deep-charcoal placeholder:text-light-on-surface-variant focus:outline-none focus:border-deep-charcoal"
              />
            </label>
          </div>

          <label className="flex flex-col gap-xs">
            <span className="font-label text-label-md text-deep-charcoal">Event Type</span>
            <select
              {...register('eventType')}
              className="w-full rounded px-md py-md bg-warm-white border border-cream-border text-body-md text-deep-charcoal focus:outline-none focus:border-deep-charcoal"
            >
              <option value="Jim Valley Solo Acoustic">Jim Valley Solo Acoustic</option>
              <option value="The Jim Valley Project (Full Band)">
                The Jim Valley Project (Full Band)
              </option>
              <option value="Festival / Community Concert">Festival / Community Concert</option>
              <option value="House Concert / Private Event">House Concert / Private Event</option>
            </select>
          </label>

          <div className="grid grid-cols-2 gap-md">
            <label className="flex flex-col gap-xs">
              <span className="font-label text-label-md text-deep-charcoal">Event Date</span>
              <input
                type="date"
                {...register('eventDate')}
                className="w-full rounded px-md py-md bg-warm-white border border-cream-border text-body-md text-deep-charcoal focus:outline-none focus:border-deep-charcoal"
              />
            </label>
            <label className="flex flex-col gap-xs">
              <span className="font-label text-label-md text-deep-charcoal">Est. Audience</span>
              <input
                type="number"
                placeholder="150"
                {...register('audience')}
                className="w-full rounded px-md py-md bg-warm-white border border-cream-border text-body-md text-deep-charcoal placeholder:text-light-on-surface-variant focus:outline-none focus:border-deep-charcoal"
              />
            </label>
          </div>

          <label className="flex flex-col gap-xs">
            <span className="font-label text-label-md text-deep-charcoal">Venue &amp; Location</span>
            <input
              type="text"
              placeholder="Venue name, City, State"
              {...register('venue')}
              className="w-full rounded px-md py-md bg-warm-white border border-cream-border text-body-md text-deep-charcoal placeholder:text-light-on-surface-variant focus:outline-none focus:border-deep-charcoal"
            />
          </label>

          <label className="flex flex-col gap-xs">
            <span className="font-label text-label-md text-deep-charcoal">Additional Message</span>
            <textarea
              rows={3}
              placeholder="Tell us about your event..."
              {...register('message')}
              className="w-full rounded px-md py-md bg-warm-white border border-cream-border text-body-md text-deep-charcoal placeholder:text-light-on-surface-variant focus:outline-none focus:border-deep-charcoal"
            />
          </label>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-md px-xl rounded-full bg-deep-charcoal text-on-deep-charcoal font-label text-label-lg"
          >
            Send Booking Enquiry
          </button>
        </form>

        {/* Direct Contact */}
        <section className="bg-warm-cream rounded-md border border-cream-border p-lg flex flex-col gap-xs">
          <span className="font-label text-label-md text-light-on-surface-variant">
            Direct Artist Contact
          </span>
          <a
            href="mailto:JimValley@Comcast.net"
            className="font-body text-body-md text-deep-charcoal underline underline-offset-4"
          >
            JimValley@Comcast.net
          </a>
        </section>
      </main>
    </AppShell>
  );
}
