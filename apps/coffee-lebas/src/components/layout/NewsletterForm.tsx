import { useState } from 'react';
import { Icon } from '../ui/Icon';
import './Newsletter.css';

type NewsletterFormProps = {
  variant?: 'footer' | 'section';
};

export function NewsletterForm({ variant = 'footer' }: NewsletterFormProps) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'error' | 'done'>('idle');

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    setStatus(valid ? 'done' : 'error');
  };

  if (status === 'done') {
    return (
      <div className={`newsletter newsletter--${variant} is-done`} role="status">
        <Icon name="check" size={18} />
        <p>
          عضویت شما ثبت شد. کد تخفیف <span className="latin">COFFEE10</span> برای اولین
          خرید شما فعال است.
        </p>
      </div>
    );
  }

  return (
    <form
      className={`newsletter newsletter--${variant}`}
      onSubmit={submit}
      noValidate
    >
      <label className="visually-hidden" htmlFor={`newsletter-${variant}`}>
        ایمیل شما
      </label>
      <input
        id={`newsletter-${variant}`}
        type="email"
        value={email}
        placeholder="ایمیل شما"
        onChange={(event) => {
          setEmail(event.target.value);
          if (status === 'error') setStatus('idle');
        }}
        aria-invalid={status === 'error'}
      />
      <button type="submit" aria-label="عضویت در خبرنامه">
        <span>عضویت</span>
        <Icon name="arrow" size={16} />
      </button>
      {status === 'error' && (
        <p className="newsletter__error" role="alert">
          یک ایمیل معتبر وارد کنید.
        </p>
      )}
    </form>
  );
}
