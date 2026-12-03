import { useNavigate, useSearchParams } from 'react-router-dom';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { AppShell } from '@/components/layout/AppShell';
import { ContextualHeader } from '@/components/layout/ContextualHeader';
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
    control,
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
          <div className="flex flex-col gap-xs">
            <Label htmlFor="rp-school">School or Organization</Label>
            <Input
              id="rp-school"
              type="text"
              placeholder="e.g., Sunnydale Elementary"
              {...register('schoolName')}
              className="rounded-md bg-rp-warm-white border-lavender-border focus:border-rainbow-purple"
            />
            {errors.schoolName && (
              <span className="font-body text-body-sm text-error">{errors.schoolName.message}</span>
            )}
          </div>

          <div className="flex flex-col gap-xs">
            <Label htmlFor="rp-contact">Contact Name</Label>
            <Input
              id="rp-contact"
              type="text"
              placeholder="Principal / PTA Coordinator"
              {...register('contactName')}
              className="rounded-md bg-rp-warm-white border-lavender-border focus:border-rainbow-purple"
            />
            {errors.contactName && (
              <span className="font-body text-body-sm text-error">
                {errors.contactName.message}
              </span>
            )}
          </div>

          <div className="flex flex-col gap-xs">
            <Label htmlFor="rp-email">Email</Label>
            <Input
              id="rp-email"
              type="email"
              placeholder="principal@school.edu"
              {...register('email')}
              className="rounded-md bg-rp-warm-white border-lavender-border focus:border-rainbow-purple"
            />
            {errors.email && (
              <span className="font-body text-body-sm text-error">{errors.email.message}</span>
            )}
          </div>

          <div className="flex flex-col gap-xs">
            <Label htmlFor="rp-program-type">Program Type</Label>
            <Controller
              control={control}
              name="programType"
              render={({ field }) => (
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger
                    id="rp-program-type"
                    className="rounded-md bg-rp-warm-white border-lavender-border focus:border-rainbow-purple"
                  >
                    <SelectValue placeholder="Select program type" />
                  </SelectTrigger>
                  <SelectContent className="bg-rp-warm-white border-lavender-border">
                    <SelectItem value="School Assembly" className="focus:bg-soft-lavender">
                      School Assembly
                    </SelectItem>
                    <SelectItem value="School Workshops" className="focus:bg-soft-lavender">
                      One-Day Workshop (3 sessions)
                    </SelectItem>
                    <SelectItem value="Week-Long Residency" className="focus:bg-soft-lavender">
                      Week-Long Residency
                    </SelectItem>
                    <SelectItem value="Family Concerts" className="focus:bg-soft-lavender">
                      Family Concert
                    </SelectItem>
                    <SelectItem
                      value="School Adventures & Conferences"
                      className="focus:bg-soft-lavender"
                    >
                      Educational Conference
                    </SelectItem>
                  </SelectContent>
                </Select>
              )}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-md">
            <div className="flex flex-col gap-xs">
              <Label htmlFor="rp-date">Preferred Date</Label>
              <Controller
                control={control}
                name="preferredDate"
                render={({ field }) => (
                  <DatePicker
                    id="rp-date"
                    value={field.value}
                    onChange={field.onChange}
                    placeholder="Select preferred date"
                    variant="rainbow-planet"
                  />
                )}
              />
            </div>
            <div className="flex flex-col gap-xs">
              <Label htmlFor="rp-grades">Grade Levels</Label>
              <Input
                id="rp-grades"
                type="text"
                placeholder="K–5"
                {...register('gradeLevels')}
                className="rounded-md bg-rp-warm-white border-lavender-border focus:border-rainbow-purple"
              />
            </div>
          </div>

          <div className="flex flex-col gap-xs">
            <Label htmlFor="rp-notes">Notes &amp; Arrangements</Label>
            <Textarea
              id="rp-notes"
              rows={3}
              placeholder="Tell us about your gym, auditorium, or schedule..."
              {...register('notes')}
              className="rounded-md bg-rp-warm-white border-lavender-border focus:border-rainbow-purple"
            />
          </div>

          <Button type="submit" variant="rainbow" disabled={isSubmitting} className="w-full">
            Submit Program Request
          </Button>
        </form>
      </main>
    </AppShell>
  );
}
