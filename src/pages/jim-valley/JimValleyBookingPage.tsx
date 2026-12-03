import { useNavigate } from 'react-router-dom';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { AppShell } from '@/components/layout/AppShell';
import { Button } from '@/components/ui/button';
import { DatePicker } from '@/components/ui/date-picker';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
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
    control,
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
          <div className="flex flex-col gap-xs">
            <Label htmlFor="jv-name">Your Name</Label>
            <Input id="jv-name" type="text" placeholder="Full name" {...register('name')} />
            {errors.name && (
              <span className="font-body text-body-sm text-error">{errors.name.message}</span>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-md">
            <div className="flex flex-col gap-xs">
              <Label htmlFor="jv-email">Email</Label>
              <Input
                id="jv-email"
                type="email"
                placeholder="you@example.com"
                {...register('email')}
              />
              {errors.email && (
                <span className="font-body text-body-sm text-error">{errors.email.message}</span>
              )}
            </div>
            <div className="flex flex-col gap-xs">
              <Label htmlFor="jv-phone">Phone</Label>
              <Input
                id="jv-phone"
                type="tel"
                placeholder="(253) 555-0192"
                {...register('phone')}
              />
            </div>
          </div>

          <div className="flex flex-col gap-xs">
            <Label htmlFor="jv-event-type">Event Type</Label>
            <Controller
              control={control}
              name="eventType"
              render={({ field }) => (
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger id="jv-event-type">
                    <SelectValue placeholder="Select event type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Jim Valley Solo Acoustic">
                      Jim Valley Solo Acoustic
                    </SelectItem>
                    <SelectItem value="The Jim Valley Project (Full Band)">
                      The Jim Valley Project (Full Band)
                    </SelectItem>
                    <SelectItem value="Festival / Community Concert">
                      Festival / Community Concert
                    </SelectItem>
                    <SelectItem value="House Concert / Private Event">
                      House Concert / Private Event
                    </SelectItem>
                  </SelectContent>
                </Select>
              )}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-md">
            <div className="flex flex-col gap-xs">
              <Label htmlFor="jv-date">Event Date</Label>
              <Controller
                control={control}
                name="eventDate"
                render={({ field }) => (
                  <DatePicker
                    id="jv-date"
                    value={field.value}
                    onChange={field.onChange}
                    placeholder="Select event date"
                  />
                )}
              />
            </div>
            <div className="flex flex-col gap-xs">
              <Label htmlFor="jv-audience">Est. Audience</Label>
              <Input id="jv-audience" type="number" placeholder="150" {...register('audience')} />
            </div>
          </div>

          <div className="flex flex-col gap-xs">
            <Label htmlFor="jv-venue">Venue &amp; Location</Label>
            <Input
              id="jv-venue"
              type="text"
              placeholder="Venue name, City, State"
              {...register('venue')}
            />
          </div>

          <div className="flex flex-col gap-xs">
            <Label htmlFor="jv-message">Additional Message</Label>
            <Textarea
              id="jv-message"
              rows={3}
              placeholder="Tell us about your event..."
              {...register('message')}
            />
          </div>

          <Button type="submit" disabled={isSubmitting} className="w-full">
            Send Booking Enquiry
          </Button>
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
