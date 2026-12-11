import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Send,
} from 'lucide-react';

import { services } from '../data/services';
import { siteConfig } from '../data/siteConfig';
import { submitEnquiry } from '../services/enquiryApi';

const initial = {
  name: '',
  email: '',
  phone: '',
  company: '',
  service: '',
  message: '',
};

function validate(values) {
  const errors = {};

  if (!values.name.trim()) {
    errors.name = 'Enter your name.';
  } else if (values.name.trim().length < 2) {
    errors.name = 'Name should be at least 2 characters.';
  }

  if (!values.email.trim()) {
    errors.email = 'Enter your email address.';
  } else if (
    !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())
  ) {
    errors.email = 'Enter a valid email, like name@company.com.';
  }

  const digits = values.phone.replace(/\D/g, '');

  if (!values.phone.trim()) {
    errors.phone = 'Enter your phone number.';
  } else if (digits.length < 10 || digits.length > 13) {
    errors.phone = 'Enter a valid phone number.';
  }

  if (!values.service) {
    errors.service = 'Choose the service you need.';
  }

  if (!values.message.trim()) {
    errors.message = 'Tell us a little about your requirement.';
  } else if (values.message.trim().length < 10) {
    errors.message =
      'Please add a few more details (10+ characters).';
  }

  return errors;
}

function Field({ id, label, error, required, children }) {
  return (
    <div className={`field ${error ? 'has-error' : ''}`}>
      <label htmlFor={id} className="field__label">
        {label}{' '}
        {required && (
          <span className="field__req" aria-hidden="true">
            *
          </span>
        )}
      </label>

      {children}

      {error && (
        <p
          className="field__error"
          id={`${id}-error`}
          role="alert"
        >
          {error}
        </p>
      )}
    </div>
  );
}

const serviceOptions = [
  ...services.map((s) => s.title),
  'Free Digital Audit',
  'Other',
];

export default function ContactForm() {
  const [params] = useSearchParams();

  const [values, setValues] = useState(() => {
    const requested = params.get('service');

    return serviceOptions.includes(requested)
      ? { ...initial, service: requested }
      : { ...initial };
  });

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState('idle');
  const [serverError, setServerError] = useState('');
  const [notificationFailed, setNotificationFailed] = useState(false);

  const onChange = (e) => {
    const { name, value } = e.target;

    const next = {
      ...values,
      [name]: value,
    };

    setValues(next);

    if (touched[name]) {
      setErrors(validate(next));
    }

    if (status === 'error') {
      setStatus('idle');
      setServerError('');
      setNotificationFailed(false);
    }
  };

  const onBlur = (e) => {
    const fieldName = e.target.name;

    setTouched((previous) => ({
      ...previous,
      [fieldName]: true,
    }));

    setErrors(validate(values));
  };

  const onSubmit = async (e) => {
    e.preventDefault();

    const found = validate(values);

    setErrors(found);

    setTouched({
      name: true,
      email: true,
      phone: true,
      service: true,
      message: true,
    });

    if (Object.keys(found).length > 0) {
      const firstError = Object.keys(found)[0];
      const firstElement =
        document.getElementById(`cf-${firstError}`);

      firstElement?.focus();

      return;
    }

    setStatus('loading');
    setServerError('');
    setNotificationFailed(false);

    try {
      const result = await submitEnquiry({
        ...values,
        source: 'website',
      });

      if (result.email_sent === false) {
        setNotificationFailed(true);
        setServerError(
          'Your enquiry was saved, but our team may not have been notified. Please contact us directly if your request is urgent.'
        );
        setStatus('error');
        return;
      }

      // Only show success when Django request succeeds
      setStatus('success');

      setValues({
        ...initial,
      });

      setErrors({});
      setTouched({});
    } catch (err) {
      console.error('Enquiry submission failed:', err);

      setServerError(
        err?.message ||
          'Your enquiry could not be sent. Please try again.'
      );

      setStatus('error');
    }
  };

  const show = (name) =>
    touched[name] && errors[name];

  const aria = (name) =>
    show(name)
      ? {
          'aria-invalid': true,
          'aria-describedby': `cf-${name}-error`,
        }
      : {};

  return (
    <form
      className="contact-form"
      onSubmit={onSubmit}
      noValidate
      aria-label="Enquiry form"
    >
      <AnimatePresence>
        {status === 'success' && (
          <motion.div
            className="form-alert form-alert--success"
            role="status"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
          >
            <CheckCircle2
              size={20}
              aria-hidden="true"
            />

            <div>
              <strong>Enquiry sent.</strong>{' '}
              Thank you! Our team will contact you within
              one business day.

              <button
                type="button"
                className="form-alert__link"
                onClick={() => setStatus('idle')}
              >
                Send another enquiry
              </button>
            </div>
          </motion.div>
        )}

        {status === 'error' && (
          <motion.div
            className="form-alert form-alert--error"
            role="alert"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
          >
            <AlertCircle
              size={20}
              aria-hidden="true"
            />

            <div>
              <strong>
                {notificationFailed
                  ? 'Enquiry saved, but email notification failed.'
                  : 'Enquiry not sent.'}
              </strong>{' '}
              {serverError} You can also call{' '}
              <a href={siteConfig.phoneLink}>
                {siteConfig.phone}
              </a>
              .
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="contact-form__grid">
        <Field
          id="cf-name"
          label="Name"
          required
          error={show('name')}
        >
          <input
            id="cf-name"
            name="name"
            type="text"
            autoComplete="name"
            value={values.name}
            onChange={onChange}
            onBlur={onBlur}
            placeholder="Your full name"
            required
            {...aria('name')}
          />
        </Field>

        <Field
          id="cf-email"
          label="Email"
          required
          error={show('email')}
        >
          <input
            id="cf-email"
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={onChange}
            onBlur={onBlur}
            placeholder="name@company.com"
            required
            {...aria('email')}
          />
        </Field>

        <Field
          id="cf-phone"
          label="Phone"
          required
          error={show('phone')}
        >
          <input
            id="cf-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            value={values.phone}
            onChange={onChange}
            onBlur={onBlur}
            placeholder="10-digit mobile number"
            required
            {...aria('phone')}
          />
        </Field>

        <Field
          id="cf-company"
          label="Company"
        >
          <input
            id="cf-company"
            name="company"
            type="text"
            autoComplete="organization"
            value={values.company}
            onChange={onChange}
            placeholder="Business name (optional)"
          />
        </Field>

        <Field
          id="cf-service"
          label="Service Required"
          required
          error={show('service')}
        >
          <select
            id="cf-service"
            name="service"
            value={values.service}
            onChange={onChange}
            onBlur={onBlur}
            required
            {...aria('service')}
          >
            <option value="">
              Select a service
            </option>

            <optgroup label="Digital Marketing">
              {services
                .filter(
                  (s) =>
                    s.category === 'digital-marketing'
                )
                .map((s) => (
                  <option
                    key={s.slug}
                    value={s.title}
                  >
                    {s.title}
                  </option>
                ))}
            </optgroup>

            <optgroup label="AI-Integrated Web Services">
              {services
                .filter(
                  (s) =>
                    s.category === 'web-services'
                )
                .map((s) => (
                  <option
                    key={s.slug}
                    value={s.title}
                  >
                    {s.title}
                  </option>
                ))}
            </optgroup>

            <option value="Free Digital Audit">
              Free Digital Audit
            </option>

            <option value="Other">
              Other / Not sure yet
            </option>
          </select>
        </Field>

        <Field
          id="cf-message"
          label="Message"
          required
          error={show('message')}
        >
          <textarea
            id="cf-message"
            name="message"
            rows="5"
            value={values.message}
            onChange={onChange}
            onBlur={onBlur}
            placeholder="Tell us about your business and goals"
            required
            {...aria('message')}
          />
        </Field>
      </div>

      <button
        type="submit"
        className="btn btn--primary btn--lg contact-form__submit"
        disabled={status === 'loading'}
      >
        {status === 'loading' ? (
          <>
            <Loader2
              size={18}
              className="spin"
              aria-hidden="true"
            />
            Sending…
          </>
        ) : (
          <>
            Send Enquiry
            <Send
              size={18}
              aria-hidden="true"
            />
          </>
        )}
      </button>

      <p className="contact-form__note">
        We reply within one business day. Your details
        are never shared.
      </p>
    </form>
  );
}
