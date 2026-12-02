import { useNavigate, useSearchParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { AppShell } from '@/components/layout/AppShell';
import { ContextualHeader } from '@/components/layout/ContextualHeader';
import { useToast } from '@/contexts/ToastContext';

const schoolBookingSchema = z.object({
  schoolName: z.string().min(2, 'Please enter your school or organization name'),
  contactName: z.string().min(2, 'Please enter a contact name'),
  email: z.string().email('Please enter a valid email address'),
  programType: z.string().min(1),
  preferredDate: z.string().optional(),
  gradeLevels: z.string().optional(),
  notes: z.string().optional(),
});

type SchoolBookingValues = z.infer<typeof schoolBookingSchema>;

export function SchoolProgramBookingPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { showToast } = useToast();

  const initialType = searchParams.get('type') ?? 'School Assembly';

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SchoolBookingValues>({
    resolver: zodResolver(schoolBookingSchema),
    defaultValues: {
      programType: initialType,
    },
  });

  const onSubmit = (data: SchoolBookingValues) => {
    showToast('School program request prepared');
    navigate('/shared/confirmation', {
      state: {
        type: 'school-booking',
        brand: 'rainbow-planet',
        summary: `${data.programType} for ${data.schoolName}`,
      },
    });
  };

  return (
    <AppShell
      surface="rainbow-planet"
      showBottomNav={false}
      customHeader={
        <ContextualHeader
          title="Book School Program"
          backTo="/rainbow-planet/programs"
          backLabel="Back to Programs"
          variant="rainbow-planet"
          centered
        />
      }
    >
      <main className="flex-1 px-xl py-2xl pb-4xl flex flex-col gap-2xl">
        <p className="font-body text-body-md text-light-on-surface-variant">
          Schedule a Rainbow Planet assembly, one-day workshop, week-long residency, or family concert.
        </p>

        <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-lg">
          <label className="flex flex-col gap-xs">
            <span className="font-label text-label-md text-deep-charcoal">
              School or Organization
            </span>
            <input
              type="text"
              placeholder="e.g., Sunnydale Elementary"
              {...register('schoolName')}
              className="w-full rounded-md px-md py-md bg-rp-warm-white border border-lavender-border text-body-md text-deep-charcoal focus:outline-none focus:border-rainbow-purple"
            />
            {errors.schoolName && (
              <span className="font-body text-body-sm text-error">{errors.schoolName.message}</span>
            )}
          </label>

          <label className="flex flex-col gap-xs">
            <span className="font-label text-label-md text-deep-charcoal">Contact Name</span>
            <input
              type="text"
              placeholder="Principal / PTA Coordinator"
              {...register('contactName')}
              className="w-full rounded-md px-md py-md bg-rp-warm-white border border-lavender-border text-body-md text-deep-charcoal focus:outline-none focus:border-rainbow-purple"
            />
            {errors.contactName && (
              <span className="font-body text-body-sm text-error">
                {errors.contactName.message}
              </span>
            )}
          </label>

          <label className="flex flex-col gap-xs">
            <span className="font-label text-label-md text-deep-charcoal">Email</span>
            <input
              type="email"
              placeholder="principal@school.edu"
              {...register('email')}
              className="w-full rounded-md px-md py-md bg-rp-warm-white border border-lavender-border text-body-md text-deep-charcoal focus:outline-none focus:border-rainbow-purple"
            />
            {errors.email && (
              <span className="font-body text-body-sm text-error">{errors.email.message}</span>
            )}
          </label>

          <label className="flex flex-col gap-xs">
            <span className="font-label text-label-md text-deep-charcoal">Program Type</span>
            <select
              {...register('programType')}
              className="w-full rounded-md px-md py-md bg-rp-warm-white border border-lavender-border text-body-md text-deep-charcoal focus:outline-none focus:border-rainbow-purple"
            >
              <option value="School Assembly">School Assembly</option>
              <option value="School Workshops">One-Day Workshop (3 sessions)</option>
              <option value="Week-Long Residency">Week-Long Residency</option>
              <option value="Family Concerts">Family Concert</option>
              <option value="School Adventures & Conferences">Educational Conference</option>
            </select>
          </label>

          <div className="grid grid-cols-2 gap-md">
            <label className="flex flex-col gap-xs">
              <span className="font-label text-label-md text-deep-charcoal">Preferred Date</span>
              <input
                type="date"
                {...register('preferredDate')}
                className="w-full rounded-md px-md py-md bg-rp-warm-white border border-lavender-border text-body-md text-deep-charcoal focus:outline-none focus:border-rainbow-purple"
              />
            </label>
            <label className="flex flex-col gap-xs">
              <span className="font-label text-label-md text-deep-charcoal">Grade Levels</span>
              <input
                type="text"
                placeholder="K–5"
                {...register('gradeLevels')}
                className="w-full rounded-md px-md py-md bg-rp-warm-white border border-lavender-border text-body-md text-deep-charcoal focus:outline-none focus:border-rainbow-purple"
              />
            </label>
          </div>

          <label className="flex flex-col gap-xs">
            <span className="font-label text-label-md text-deep-charcoal">
              Notes &amp; Arrangements
            </span>
            <textarea
              rows={3}
              placeholder="Tell us about your gym, auditorium, or schedule..."
              {...register('notes')}
              className="w-full rounded-md px-md py-md bg-rp-warm-white border border-lavender-border text-body-md text-deep-charcoal focus:outline-none focus:border-rainbow-purple"
            />
          </label>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-md px-xl rounded-full bg-rainbow-purple text-on-rainbow-purple font-label text-label-lg"
          >
            Submit Program Request
          </button>
        </form>
      </main>
    </AppShell>
  );
}
