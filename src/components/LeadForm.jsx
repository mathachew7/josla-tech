import { useMemo, useState } from 'react';

const initialForm = {
  name: '',
  email: '',
  company: '',
  phone: '',
  service: '',
  timeline: '',
  budget: '',
  message: '',
  website: '',
};

const ajaxEndpoint = 'https://formsubmit.co/ajax/subashwork10@gmail.com';
const formEndpoint = 'https://formsubmit.co/subashwork10@gmail.com';

function validateForm(form, compact) {
  const nextErrors = {};

  if (form.name.trim().length < 2) {
    nextErrors.name = 'Please enter a valid name.';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(form.email.trim())) {
    nextErrors.email = 'Please enter a valid work email.';
  }

  if (form.company.trim().length < 2) {
    nextErrors.company = 'Please enter your company name.';
  }

  const phoneDigits = form.phone.replace(/\D/g, '');
  if (phoneDigits.length < 10 || phoneDigits.length > 15) {
    nextErrors.phone = 'Please enter a valid phone number.';
  }

  if (!compact) {
    if (!form.service) {
      nextErrors.service = 'Please choose a service.';
    }
    if (!form.timeline) {
      nextErrors.timeline = 'Please choose a timeline.';
    }
    if (!form.budget) {
      nextErrors.budget = 'Please choose a budget range.';
    }
  }

  if (form.message.trim().length < 20) {
    nextErrors.message = 'Project brief should be at least 20 characters.';
  }

  return nextErrors;
}

export default function LeadForm({ compact = false }) {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ state: 'idle', message: '' });

  const isSubmitting = status.state === 'submitting';
  const isSuccess = status.state === 'success';

  const budgetOptions = useMemo(
    () => ['Under $25k', '$25k - $75k', '$75k - $150k', '$150k+'],
    [],
  );

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (form.website) {
      return;
    }

    const nextErrors = validateForm(form, compact);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setStatus({ state: 'error', message: 'Please fix the highlighted fields and try again.' });
      return;
    }

    setErrors({});
    setStatus({ state: 'submitting', message: 'Sending your request...' });

    const formData = new FormData();
    Object.entries(form).forEach(([key, value]) => {
      if (key !== 'website') {
        formData.append(key, value);
      }
    });

    formData.append('_subject', 'New Josla Tech Website Project Request');
    formData.append('_template', 'table');
    formData.append('_captcha', 'false');
    formData.append('_replyto', form.email);
    formData.append(
      '_autoresponse',
      'Thank you for contacting Josla Tech. We received your request and will respond within one business day.',
    );

    try {
      const response = await fetch(ajaxEndpoint, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
        },
        body: formData,
      });

      const data = await response.json();
      const success = data?.success === true || data?.success === 'true';

      if (!response.ok || !success) {
        throw new Error(data?.message || 'Could not send form.');
      }

      setStatus({
        state: 'success',
        message: 'Message sent successfully. Our team will contact you shortly.',
      });
      setForm(initialForm);
    } catch (error) {
      setStatus({
        state: 'error',
        message: `${error.message || 'Submission failed.'} If this persists, email subashwork10@gmail.com directly.`,
      });
    }
  };

  const fieldClass = (fieldName) =>
    `w-full rounded-xl border bg-white px-4 py-3 text-brandInk outline-none transition placeholder:text-brandMuted/70 focus:border-brandPrimary focus:ring-1 focus:ring-brandPrimary ${
      errors[fieldName] ? 'border-red-400 ring-1 ring-red-300' : 'border-brandLine'
    }`;

  return (
    <form
      action={formEndpoint}
      method="POST"
      onSubmit={handleSubmit}
      className={`grid gap-4 ${compact ? '' : 'mt-4'}`}
      noValidate
    >
      <input type="hidden" name="_subject" value="New Josla Tech Website Project Request" />
      <input type="hidden" name="_template" value="table" />
      <input type="hidden" name="_captcha" value="false" />
      <input
        type="hidden"
        name="_autoresponse"
        value="Thank you for contacting Josla Tech. We received your request and will respond within one business day."
      />

      <input
        type="text"
        name="website"
        value={form.website}
        onChange={handleChange}
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
      />

      {isSuccess && (
        <div className="rounded-xl border border-emerald-300 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
          {status.message}
        </div>
      )}

      {!isSuccess && status.message && status.state === 'error' && (
        <div className="rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-700">
          {status.message}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="field-wrap">
          <span>Name</span>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            required
            placeholder="Alex Johnson"
            className={fieldClass('name')}
          />
          {errors.name && <span className="text-xs text-red-600">{errors.name}</span>}
        </label>
        <label className="field-wrap">
          <span>Work Email</span>
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            required
            placeholder="alex@company.com"
            className={fieldClass('email')}
          />
          {errors.email && <span className="text-xs text-red-600">{errors.email}</span>}
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="field-wrap">
          <span>Company</span>
          <input
            name="company"
            value={form.company}
            onChange={handleChange}
            required
            placeholder="Company name"
            className={fieldClass('company')}
          />
          {errors.company && <span className="text-xs text-red-600">{errors.company}</span>}
        </label>

        <label className="field-wrap">
          <span>Phone</span>
          <input
            name="phone"
            value={form.phone}
            onChange={handleChange}
            required
            placeholder="(469) 801-9025"
            className={fieldClass('phone')}
          />
          {errors.phone && <span className="text-xs text-red-600">{errors.phone}</span>}
        </label>
      </div>

      {!compact && (
        <div className="grid gap-4 sm:grid-cols-3">
          <label className="field-wrap">
            <span>Service</span>
            <select name="service" value={form.service} onChange={handleChange} required className={fieldClass('service')}>
              <option value="">Select</option>
              <option value="Web App Development">Web App Development</option>
              <option value="Mobile App Engineering">Mobile App Engineering</option>
              <option value="Cloud Infrastructure">Cloud Infrastructure</option>
              <option value="Data and AI Features">Data and AI Features</option>
            </select>
            {errors.service && <span className="text-xs text-red-600">{errors.service}</span>}
          </label>

          <label className="field-wrap">
            <span>Timeline</span>
            <select name="timeline" value={form.timeline} onChange={handleChange} required className={fieldClass('timeline')}>
              <option value="">Select</option>
              <option value="Immediate (0-30 days)">Immediate (0-30 days)</option>
              <option value="Near term (1-3 months)">Near term (1-3 months)</option>
              <option value="Planned (3+ months)">Planned (3+ months)</option>
            </select>
            {errors.timeline && <span className="text-xs text-red-600">{errors.timeline}</span>}
          </label>

          <label className="field-wrap">
            <span>Budget</span>
            <select name="budget" value={form.budget} onChange={handleChange} required className={fieldClass('budget')}>
              <option value="">Select</option>
              {budgetOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            {errors.budget && <span className="text-xs text-red-600">{errors.budget}</span>}
          </label>
        </div>
      )}

      <label className="field-wrap">
        <span>Project Brief</span>
        <textarea
          rows={compact ? 4 : 5}
          name="message"
          value={form.message}
          onChange={handleChange}
          required
          placeholder="Tell us what you're building, what is blocked, and your target launch timeline."
          className={fieldClass('message')}
        />
        {errors.message && <span className="text-xs text-red-600">{errors.message}</span>}
      </label>

      <button type="submit" disabled={isSubmitting} className="btn-main w-full justify-center disabled:cursor-not-allowed disabled:opacity-70">
        {isSubmitting ? 'Sending...' : 'Send Project Request'}
      </button>

      <p className="text-xs text-brandMuted">
        Form submissions are routed to subashwork10@gmail.com using FormSubmit.
      </p>
      <a
        href="mailto:subashwork10@gmail.com?subject=Project%20Inquiry%20from%20Website"
        className="text-xs font-semibold text-brandPrimary underline decoration-transparent transition hover:decoration-brandPrimary"
      >
        Prefer direct email? Click here.
      </a>
    </form>
  );
}
