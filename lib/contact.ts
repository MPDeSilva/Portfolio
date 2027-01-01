// Public contact address, shown on the contact page and used as the reply-to on
// confirmation emails. Leave NEXT_PUBLIC_CONTACT_EMAIL unset until the mailbox or
// forwarder exists. Never put a personal address here: it is visible to everyone.
export const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL || '';

// sessionStorage key used to pass the estimator brief to the contact form.
export const BRIEF_STORAGE_KEY = 'mds-project-brief';
