import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { FiSend, FiCheckCircle, FiAlertCircle } from 'react-icons/fi';
import emailjs from '@emailjs/browser';
import toast from 'react-hot-toast';
import { GlowButton } from '@/components/ui/GlowButton';
import { Button } from '@/components/ui/Button';
import { AnimatedSection } from '@/components/ui/AnimatedSection';
import { BUSINESS } from '@/data/business';
import { cn } from '@/utils/cn';

interface ContactFormData {
  fullName: string;
  phone: string;
  email: string;
  interest: string;
  message: string;
  preferredContact: 'whatsapp' | 'call';
}

type FormStatus = 'idle' | 'submitting' | 'success' | 'error';

const interestOptions = [
  { value: '', label: 'Select your interest' },
  { value: 'buying', label: 'Buying a Volvo' },
  { value: 'selling', label: 'Selling my car' },
  { value: 'service', label: 'Service / Maintenance' },
  { value: 'consultancy', label: 'Consultancy / Advice' },
  { value: 'other', label: 'Other' },
];

const validateNigerianPhone = (value: string): boolean | string => {
  const cleaned = value.replace(/\D/g, '');
  if (cleaned.length !== 11) return 'Phone number must be 11 digits';
  if (!cleaned.startsWith('0')) return 'Phone number must start with 0';
  return true;
};

export const ContactForm = () => {
  const [status, setStatus] = useState<FormStatus>('idle');
  const [cooldown, setCooldown] = useState(0);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    defaultValues: {
      preferredContact: 'whatsapp',
    },
  });

  useEffect(() => {
    if (cooldown > 0) {
      const timer = setTimeout(() => setCooldown(cooldown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [cooldown]);

  const onSubmit = async (data: ContactFormData) => {
    if (cooldown > 0) return;

    setStatus('submitting');

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    // Demo mode if env vars not set
    if (!serviceId || !templateId || !publicKey) {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      setStatus('success');
      setCooldown(30);
      toast.success('Message received (demo mode)');
      reset();
      return;
    }

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: data.fullName,
          from_phone: data.phone,
          from_email: data.email || 'Not provided',
          interest: data.interest,
          message: data.message,
          preferred_contact: data.preferredContact,
        },
        publicKey
      );

      setStatus('success');
      setCooldown(30);
      toast.success('Message sent! Val will respond shortly.');
      reset();
    } catch {
      setStatus('error');
      toast.error("Couldn't send. Please WhatsApp Val directly.");
    }
  };

  const inputClasses = cn(
    'w-full rounded-xl border border-neutral/20 bg-white px-4 py-3 font-inter text-sm text-dark',
    'placeholder:text-neutral/40',
    'focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20',
    'transition-colors duration-200'
  );

  const errorClasses = 'border-red-400 focus:border-red-400 focus:ring-red-400/20';

  if (status === 'success') {
    return (
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <AnimatedSection>
            <div className="mx-auto max-w-lg rounded-2xl border border-neutral/10 bg-light p-8 text-center">
              <FiCheckCircle className="mx-auto h-16 w-16 text-green-500" />
              <h3 className="mt-6 font-clash text-xl font-semibold text-dark">
                Message Sent!
              </h3>
              <p className="mt-3 font-inter text-sm text-neutral/70">
                Val will get back to you shortly — usually within minutes on WhatsApp. Thank you for reaching out.
              </p>
              <div className="mt-6">
                <Button
                  variant="outline"
                  href={`tel:${BUSINESS.phone}`}
                  className="border-dark text-dark hover:bg-dark hover:text-white"
                >
                  Call Val Now
                </Button>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-5 lg:gap-16">
          {/* Form */}
          <AnimatedSection direction="left" className="lg:col-span-3">
            <div className="rounded-2xl border border-neutral/10 bg-light p-6 md:p-8">
              <h2 className="mb-6 font-clash text-2xl font-semibold text-dark">
                Send a Message
              </h2>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                {/* Full Name */}
                <div>
                  <label
                    htmlFor="fullName"
                    className="mb-2 block font-inter text-sm font-medium text-dark"
                  >
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    placeholder="Your full name"
                    aria-required="true"
                    aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                    {...register('fullName', {
                      required: 'Name is required',
                      minLength: { value: 2, message: 'Name must be at least 2 characters' },
                    })}
                    className={cn(inputClasses, errors.fullName && errorClasses)}
                  />
                  {errors.fullName && (
                    <p id="fullName-error" className="mt-1 flex items-center gap-1 font-inter text-xs text-red-500">
                      <FiAlertCircle className="h-3 w-3" />
                      {errors.fullName.message}
                    </p>
                  )}
                </div>

                {/* Phone */}
                <div>
                  <label
                    htmlFor="phone"
                    className="mb-2 block font-inter text-sm font-medium text-dark"
                  >
                    Phone Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    placeholder="08012345678"
                    aria-required="true"
                    aria-describedby={errors.phone ? 'phone-error' : undefined}
                    {...register('phone', {
                      required: 'Phone number is required',
                      validate: validateNigerianPhone,
                    })}
                    className={cn(inputClasses, errors.phone && errorClasses)}
                  />
                  {errors.phone && (
                    <p id="phone-error" className="mt-1 flex items-center gap-1 font-inter text-xs text-red-500">
                      <FiAlertCircle className="h-3 w-3" />
                      {errors.phone.message}
                    </p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block font-inter text-sm font-medium text-dark"
                  >
                    Email <span className="text-neutral">(optional)</span>
                  </label>
                  <input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    {...register('email', {
                      pattern: {
                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message: 'Invalid email address',
                      },
                    })}
                    className={cn(inputClasses, errors.email && errorClasses)}
                  />
                  {errors.email && (
                    <p className="mt-1 flex items-center gap-1 font-inter text-xs text-red-500">
                      <FiAlertCircle className="h-3 w-3" />
                      {errors.email.message}
                    </p>
                  )}
                </div>

                {/* Interest */}
                <div>
                  <label
                    htmlFor="interest"
                    className="mb-2 block font-inter text-sm font-medium text-dark"
                  >
                    Interest <span className="text-red-500">*</span>
                  </label>
                  <select
                    id="interest"
                    aria-required="true"
                    aria-describedby={errors.interest ? 'interest-error' : undefined}
                    {...register('interest', { required: 'Please select your interest' })}
                    className={cn(
                      inputClasses,
                      'appearance-none bg-[url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' fill=\'none\' viewBox=\'0 0 20 20\'%3E%3Cpath stroke=\'%236E7480\' stroke-linecap=\'round\' stroke-linejoin=\'round\' stroke-width=\'1.5\' d=\'m6 8 4 4 4-4\'/%3E%3C/svg%3E")] bg-[length:20px] bg-[right_12px_center] bg-no-repeat pr-10',
                      errors.interest && errorClasses
                    )}
                  >
                    {interestOptions.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                  {errors.interest && (
                    <p id="interest-error" className="mt-1 flex items-center gap-1 font-inter text-xs text-red-500">
                      <FiAlertCircle className="h-3 w-3" />
                      {errors.interest.message}
                    </p>
                  )}
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="message"
                    className="mb-2 block font-inter text-sm font-medium text-dark"
                  >
                    Your Message <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    placeholder="Tell Val what you're looking for..."
                    aria-required="true"
                    aria-describedby={errors.message ? 'message-error' : undefined}
                    {...register('message', {
                      required: 'Message is required',
                      minLength: { value: 10, message: 'Message must be at least 10 characters' },
                    })}
                    className={cn(inputClasses, 'resize-none', errors.message && errorClasses)}
                  />
                  {errors.message && (
                    <p id="message-error" className="mt-1 flex items-center gap-1 font-inter text-xs text-red-500">
                      <FiAlertCircle className="h-3 w-3" />
                      {errors.message.message}
                    </p>
                  )}
                </div>

                {/* Preferred Contact */}
                <div>
                  <p className="mb-3 font-inter text-sm font-medium text-dark">
                    Preferred Contact Method
                  </p>
                  <div className="flex gap-6">
                    <label className="flex cursor-pointer items-center gap-2">
                      <input
                        type="radio"
                        value="whatsapp"
                        {...register('preferredContact')}
                        className="h-4 w-4 border-neutral/30 text-accent focus:ring-accent/50"
                      />
                      <span className="font-inter text-sm text-dark">WhatsApp</span>
                    </label>
                    <label className="flex cursor-pointer items-center gap-2">
                      <input
                        type="radio"
                        value="call"
                        {...register('preferredContact')}
                        className="h-4 w-4 border-neutral/30 text-accent focus:ring-accent/50"
                      />
                      <span className="font-inter text-sm text-dark">Phone Call</span>
                    </label>
                  </div>
                </div>

                {/* Submit */}
                <GlowButton
                  onClick={handleSubmit(onSubmit)}
                  icon={
                    status === 'submitting' ? (
                      <div className="h-5 w-5 animate-spin rounded-full border-2 border-dark border-t-transparent" />
                    ) : (
                      <FiSend className="h-5 w-5" />
                    )
                  }
                  className={cn('w-full', cooldown > 0 && 'opacity-50 cursor-not-allowed')}
                >
                  {status === 'submitting'
                    ? 'Sending...'
                    : cooldown > 0
                      ? `Wait ${cooldown}s`
                      : 'Send Message'}
                </GlowButton>

                {status === 'error' && (
                  <p className="flex items-center justify-center gap-2 font-inter text-sm text-red-500">
                    <FiAlertCircle className="h-4 w-4" />
                    Couldn&apos;t send. Please WhatsApp Val directly.
                  </p>
                )}
              </form>
            </div>
          </AnimatedSection>

          {/* Visual */}
          <AnimatedSection direction="right" delay={0.15} className="hidden lg:col-span-2 lg:block">
            <div className="relative h-full min-h-[500px] overflow-hidden rounded-2xl bg-gradient-to-br from-secondary to-primary">
              <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center">
                <svg
                  viewBox="0 0 100 100"
                  className="h-24 w-24 text-white/20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                >
                  <circle cx="50" cy="50" r="45" />
                  <path d="M25 50 L40 65 L75 30" strokeWidth="2" />
                </svg>
                <p className="mt-6 font-clash text-2xl font-semibold text-white/80">
                  Let&apos;s Talk
                </p>
                <p className="mt-2 font-inter text-sm text-white/50">
                  Val responds personally to every message
                </p>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};
