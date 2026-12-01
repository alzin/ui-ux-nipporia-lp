"use client";

import { useLanguage } from "@/i18n/LanguageContext";
import { TFormData } from "@/types/formData.type";

const inputClass =
  "w-full border-2 border-ink bg-paper p-4 text-[16px] text-ink outline-none transition-shadow duration-200 focus:shadow-[6px_6px_0_#FFD21F] disabled:cursor-not-allowed disabled:opacity-50";

type Props = {
  formData: TFormData;
  isSubmitting: boolean;
  handleInputChange: (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => void;
  onSubmitClick: () => void;
};

export default function ContactFormFields({
  formData,
  isSubmitting,
  handleInputChange,
  onSubmitClick,
}: Props) {
  const { t } = useLanguage();
  const c = t.contact;

  return (
    <>
      <div className="mb-4 md:mb-6">
        <label htmlFor="company" className="mb-2 block font-bold text-ink">
          {c.companyLabel}
        </label>
        <input
          type="text"
          id="company"
          name="company"
          value={formData.company}
          onChange={handleInputChange}
          required
          disabled={isSubmitting}
          className={inputClass}
        />
      </div>

      <div className="mb-4 md:mb-6">
        <label htmlFor="name" className="mb-2 block font-bold text-ink">
          {c.nameLabel}
        </label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleInputChange}
          required
          disabled={isSubmitting}
          className={inputClass}
        />
      </div>

      <div className="mb-6">
        <label htmlFor="email" className="mb-2 block font-bold text-ink">
          {c.emailLabel}
        </label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleInputChange}
          required
          disabled={isSubmitting}
          className={inputClass}
        />
      </div>

      <div className="mb-4 md:mb-6">
        <label htmlFor="website" className="mb-2 block font-bold text-ink">
          {c.websiteLabel}
        </label>
        <input
          type="url"
          id="website"
          name="website"
          value={formData.website}
          onChange={handleInputChange}
          disabled={isSubmitting}
          className={inputClass}
        />
      </div>

      <div className="mb-4 md:mb-6">
        <label htmlFor="message" className="mb-2 block font-bold text-ink">
          {c.messageLabel}
        </label>
        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleInputChange}
          required
          disabled={isSubmitting}
          className={`${inputClass} min-h-[120px] resize-y`}
        />
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        onClick={onSubmitClick}
        className="w-full border-2 border-ink bg-ink py-4 text-lg font-bold text-paper transition-transform duration-200 hover:-translate-y-0.5 disabled:transform-none disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isSubmitting ? c.submitting : c.submitButton}
      </button>
    </>
  );
}
