export interface ContactPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactSubmissionResult {
  ok: boolean;
  configured: boolean;
  message: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContactFields(payload: ContactPayload): Partial<Record<keyof ContactPayload, string>> {
  const errors: Partial<Record<keyof ContactPayload, string>> = {};

  if (payload.name.trim().length < 2) {
    errors.name = "Please enter your name (at least 2 characters).";
  }

  if (!EMAIL_REGEX.test(payload.email.trim())) {
    errors.email = "Enter an email address in the format you@example.com.";
  }

  if (payload.subject.trim().length < 3) {
    errors.subject = "Please add a short subject (at least 3 characters).";
  }

  if (payload.message.trim().length < 10) {
    errors.message = "Please enter a message (at least 10 characters).";
  }

  return errors;
}

export async function submitContactForm(
  payload: ContactPayload
): Promise<ContactSubmissionResult> {
  const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY?.trim();

  if (!accessKey) {
    return {
      ok: false,
      configured: false,
      message:
        "Live form delivery is not configured in this environment yet. Use the email button below to open your mail client directly or copy the email address.",
    };
  }

  try {
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        access_key: accessKey,
        name: payload.name.trim(),
        email: payload.email.trim(),
        subject: `[Portfolio] ${payload.subject.trim()}`,
        message: payload.message.trim(),
        from_name: payload.name.trim(),
      }),
    });

    const data = (await response.json()) as { success?: boolean; message?: string };

    if (response.ok && data.success) {
      return {
        ok: true,
        configured: true,
        message: "Message confirmed by delivery provider. Thank you for reaching out.",
      };
    }

    return {
      ok: false,
      configured: true,
      message:
        data.message ||
        "The form provider could not deliver your message right now. Please email directly instead.",
    };
  } catch {
    return {
      ok: false,
      configured: true,
      message:
        "Network error while reaching the form provider. Please check your connection or send an email directly.",
    };
  }
}
