import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { FiSend, FiCheckCircle, FiAlertCircle } from 'react-icons/fi';
import emailjs from '@emailjs/browser';
import toast from 'react-hot-toast';
import { GlowButton } from '@/components/ui/GlowButton';
import { cn } from '@/utils/cn';

interface InquiryFormData {
  name: string;
  phone: string;
  email?: string;
  message: string;
  preferredContact?: 'whatsapp' | 'call';
}

interface InquiryFormProps {
  carTitle?: string;
  compact?: boolean;
  className?: string;
}

type FormStatus = 'idle' | 'submitting' | 'success' | 'error';

const validateNigerianPhone = (value: string): boolean | string => {
  const cleaned = value.replace(/\D/g, '');
  if (cleaned.length !== 11) return 'Phone must be 11 digits';
  if (!cleaned.startsWith('0')) return 'Must start with 0';
  return true;
};

export const InquiryForm = ({ carTitle, compact = false, className }: InquiryFormProps) => {
  const [status, setStatus] = useState<FormStatus>('idle');
  const [cooldown, setCooldown] = useState(0);

  const defaultMessage = carTitle
    ? `Hi Val, I'm interested in the ${carTitle}. Is it still available?`
    : '';

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<InquiryFormData>({
    defaultValues: {
      message: defaultMessage,
      preferredContact: 'whatsapp',
    },
  });

  useEffect(() => {
    if (cooldown > 0) {
      const timer = setTimeout(() => setCooldown(cooldown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [cooldown]);

  const onSubmit = async (data: InquiryFormData) => {
    if (cooldown > 0) return;

    setStatus('submitting');

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    // Demo mode if env vars not set
    if (!serviceId || !templateId || !publicKey) {
      await new Promise((resolve) => setTimeout(resolve, 800));
      setStatus('success');
      setCooldown(30);
      toast.success('Inquiry sent (demo mode)');
      return;
    }

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: data.name,
          from_phone: data.phone,
          from_email: data.email || 'Not provided',
          interest: carTitle ? `Inquiry: ${carTitle}` : 'General Inquiry',
          message: data.message,
          preferred_contact: data.preferredContact || 'whatsapp',
        },
        publicKey
      );

      setStatus('success');
      setCooldown(30);
      toast.success('Inquiry sent! Val will respond shortly.');
    } catch {
      setStatus('error');
      toast.error("Couldn't send. Please WhatsApp Val directly.");
    }
  };

  const inputClasses = cn(
    'w-full rounded-xl border border-neutral/20 bg-white px-4 py-2.5 font-inter text-sm text-dark',
    'placeholder:text-neutral/40',
    'focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20',
    'transition-colors duration-200'
  );

  const errorClasses = 'border-red-400 focus:border-red-400 focus:ring-red-400/20';

  if (status === 'success') {
    return (
      <div className={cn('rounded-xl bg-green-50 p-6 text-center', className)}>
        <FiCheckCircle className="mx-auto h-10 w-10 text-green-500" />
        <p className="mt-3 font-inter text-sm font-medium text-green-700">
          Inquiry sent! Val will respond shortly.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={cn('space-y-4', className)}>
      {/* Name */}
      <div>
        <input
          type="text"
          placeholder="Your name *"
          aria-label="Your name"
          aria-required="true"
          {...register('name', {
            required: 'Name is required',
            minLength: { value: 2, message: 'Min 2 characters' },
          })}
          className={cn(inputClasses, errors.name && errorClasses)}
        />
        {errors.name && (
          <p className="mt-1 flex items-center gap-1 font-inter text-xs text-red-500">
            <FiAlertCircle className="h-3 w-3" />
            {errors.name.message}
          </p>
        )}
      </div>

      {/* Phone */}
      <div>
        <input
          type="tel"
          placeholder="Phone number *"
          aria-label="Phone number"
          aria-required="true"
          {...register('phone', {
            required: 'Phone is required',
            validate: validateNigerianPhone,
          })}
          className={cn(inputClasses, errors.phone && errorClasses)}
        />
        {errors.phone && (
          <p className="mt-1 flex items-center gap-1 font-inter text-xs text-red-500">
            <FiAlertCircle className="h-3 w-3" />
            {errors.phone.message}
          </p>
        )}
      </div>

      {/* Email - only in full version */}
      {!compact && (
        <div>
          <input
            type="email"
            placeholder="Email (optional)"
            aria-label="Email"
            {...register('email', {
              pattern: {
                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                message: 'Invalid email',
              },
            })}
            className={cn(inputClasses, errors.email && errorClasses)}
          />
        </div>
      )}

      {/* Message */}
      <div>
        <textarea
          rows={compact ? 2 : 3}
          placeholder="Your message *"
          aria-label="Your message"
          aria-required="true"
          {...register('message', {
            required: 'Message is required',
            minLength: { value: 10, message: 'Min 10 characters' },
          })}
          className={cn(inputClasses, 'resize-none', errors.message && errorClasses)}
        />
        {errors.message && (
          <p className="mt-1 flex items-center gap-1 font-inter text-xs text-red-500">
            <FiAlertCircle className="h-3 w-3" />
            {errors.message.message}
          </p>
        )}
      </div>

      {/* Preferred Contact - only in full version */}
      {!compact && (
        <div className="flex gap-4">
          <label className="flex cursor-pointer items-center gap-2">
            <input
              type="radio"
              value="whatsapp"
              {...register('preferredContact')}
              className="h-4 w-4 border-neutral/30 text-accent focus:ring-accent/50"
            />
            <span className="font-inter text-xs text-dark">WhatsApp</span>
          </label>
          <label className="flex cursor-pointer items-center gap-2">
            <input
              type="radio"
              value="call"
              {...register('preferredContact')}
              className="h-4 w-4 border-neutral/30 text-accent focus:ring-accent/50"
            />
            <span className="font-inter text-xs text-dark">Call</span>
          </label>
        </div>
      )}

      {/* Submit */}
      <GlowButton
        onClick={handleSubmit(onSubmit)}
        size="sm"
        icon={
          status === 'submitting' ? (
            <div className="h-4 w-4 animate-spin rounded-full border-2 border-dark border-t-transparent" />
          ) : (
            <FiSend className="h-4 w-4" />
          )
        }
        className={cn('w-full', cooldown > 0 && 'opacity-50 cursor-not-allowed')}
      >
        {status === 'submitting'
          ? 'Sending...'
          : cooldown > 0
            ? `Wait ${cooldown}s`
            : 'Send Inquiry'}
      </GlowButton>

      {status === 'error' && (
        <p className="text-center font-inter text-xs text-red-500">
          Couldn&apos;t send. Please try WhatsApp.
        </p>
      )}
    </form>
  );
};
