
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { setGlobalLoading } from "@/components/fazero/loading-store";

const SILENTFORMS_ENDPOINT = "https://silentforms.com/api/submit";
const SILENTFORMS_KEY = import.meta.env.VITE_SILENTFORMS_KEY;

const fields = [
  { label: "Name", name: "name" },
  { label: "Company", name: "company" },
  { label: "Email", name: "email" },
  { label: "Mobile Number", name: "mobile_number" },
  { label: "Country", name: "country" },
  { label: "Services", name: "services" },
  { label: "Website", name: "website" },
  { label: "Current Challenge", name: "current_challenge" },
  { label: "Message", name: "message" },
] as const;

const serviceOptions = [
  "Digital Marketing & Lead Generation",
  "Search Visibility (SEO, AEO & GEO)",
  "Technology & CRM Solutions",
  "Referral Marketing & Partnerships",
  "Business Strategy & Market Expansion",
  "Sales Enablement & Sales Groom-Up",
];

const currentChallengeOptions = [
  "Leads",
  "Quality Leads",
  "Business Development",
  "Other",
];

const requiredFields = new Set([
  "name",
  "company",
  "email",
  "mobile_number",
  "country",
  "services",
  "current_challenge",
]);

type SilentFormsResponse = {
  status?: string;
  success?: boolean;
  ok?: boolean;
  message?: string;
};

export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [currentChallenge, setCurrentChallenge] = useState("");

  useEffect(() => {
    setGlobalLoading("contact-form", isSubmitting);

    return () => setGlobalLoading("contact-form", false);
  }, [isSubmitting]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (isSubmitting) return;

    if (!SILENTFORMS_KEY) {
      setSubmitError(
        "The contact form is temporarily unavailable. Please try again later.",
      );
      return;
    }

    const form = event.currentTarget;
    const formData = new FormData(form);

    formData.append("accessKey", SILENTFORMS_KEY);

    setIsSubmitting(true);
    setSubmitError("");

    try {
      const response = await fetch(SILENTFORMS_ENDPOINT, {
        method: "POST",
        headers: {
          Accept: "application/json",
        },
        body: formData,
      });

      const result: SilentFormsResponse = await response
        .json()
        .catch(() => ({}));

      if (!response.ok || result.status !== "success") {
        throw new Error(
          result.message ||
            "Unable to submit your request. Please check your details and try again.",
        );
      }

      form.reset();
      setCurrentChallenge("");
      setIsSubmitted(true);
    } catch (error) {
      setSubmitError(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  if (isSubmitted) {
    return (
      <div className="border border-primary bg-secondary p-8">
        <CheckCircle2 className="size-8 text-primary" />

        <h2 className="mt-5 font-display text-4xl">Thank you.</h2>

        <p className="mt-4 max-w-xl text-sm leading-7 text-muted-foreground">
          Your consultation request has been received successfully. We will
          review your details and get back to you shortly.
        </p>

        <Button
          type="button"
          variant="outline"
          className="mt-6 rounded-none"
          onClick={() => {
            setSubmitError("");
            setCurrentChallenge("");
            setIsSubmitted(false);
          }}
        >
          Submit another request
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="grid gap-5 sm:grid-cols-2"
    >
      {fields.map((field) => {
        const isRequired = requiredFields.has(field.name);
        const isFullWidth = field.name === "message";

        return (
          <div
            key={field.name}
            className={isFullWidth ? "sm:col-span-2" : ""}
          >
            <label
              htmlFor={`contact-${field.name}`}
              className="mb-2 block"
            >
              <span className="block text-[10px] font-semibold uppercase text-muted-foreground">
                {field.label}
                {isRequired && (
                  <span aria-hidden="true"> *</span>
                )}
              </span>
            </label>

            {field.name === "services" ? (
              <select
                id="contact-services"
                name="services"
                defaultValue=""
                required={isRequired}
                className="h-12 w-full rounded-none border border-input bg-background px-3 text-sm"
              >
                <option value="" disabled>
                  Select a service
                </option>

                {serviceOptions.map((service) => (
                  <option key={service} value={service}>
                    {service}
                  </option>
                ))}
              </select>
            ) : field.name === "current_challenge" ? (
              <>
                <select
                  id="contact-current_challenge"
                  name="current_challenge"
                  defaultValue=""
                  required={isRequired}
                  className="h-12 w-full rounded-none border border-input bg-background px-3 text-sm"
                  onChange={(event) =>
                    setCurrentChallenge(event.currentTarget.value)
                  }
                >
                  <option value="" disabled>
                    Select current challenge
                  </option>

                  {currentChallengeOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>

                {currentChallenge === "Other" && (
                  <div className="mt-3">
                    <label
                      htmlFor="contact-current_challenge_other"
                      className="mb-2 block text-[10px] font-semibold uppercase text-muted-foreground"
                    >
                      Specify your challenge *
                    </label>

                    <Input
                      id="contact-current_challenge_other"
                      name="current_challenge_other"
                      type="text"
                      required
                      placeholder="Please describe your challenge"
                      className="h-12 rounded-none bg-background"
                    />
                  </div>
                )}
              </>
            ) : field.name === "message" ? (
              <Textarea
                id="contact-message"
                name="message"
                required={false}
                placeholder="Tell us about your business, requirements and what you would like to achieve."
                className="min-h-32 rounded-none bg-background"
              />
            ) : (
              <Input
                id={`contact-${field.name}`}
                name={field.name}
                type={
                  field.name === "email"
                    ? "email"
                    : field.name === "website"
                      ? "url"
                      : field.name === "mobile_number"
                        ? "tel"
                        : "text"
                }
                required={isRequired}
                className="h-12 rounded-none bg-background"
              />
            )}
          </div>
        );
      })}

      <div
        className="absolute left-[-9999px]"
        aria-hidden="true"
      >
        <input
          type="text"
          name="sf_extra"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <Button
        type="submit"
        disabled={isSubmitting}
        className="h-14 rounded-none sm:col-span-2"
      >
        {isSubmitting ? "Sending..." : "Request a Consultation"}
        {!isSubmitting && <ArrowRight />}
      </Button>

      {submitError && (
        <p
          role="alert"
          className="text-xs leading-6 text-red-600 sm:col-span-2"
        >
          {submitError}
        </p>
      )}

      <p className="text-xs leading-6 text-muted-foreground sm:col-span-2">
        Your information will be securely submitted to Fazero International
        for consultation follow-up.
      </p>
    </form>
  );
}
