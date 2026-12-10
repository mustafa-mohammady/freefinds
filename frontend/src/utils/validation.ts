// Checks if a text looks like an email: name@domain.tld
// (No regular expression, so it is always fast.)
export function isValidEmail(text: string) {
  const email = text.trim();

  if (email.length > 254 || /\s/.test(email)) {
    return false;
  }

  const parts = email.split('@');
  if (parts.length !== 2) {
    return false; // no @ or more than one @
  }

  const [name, domain] = parts;
  const dot = domain.lastIndexOf('.');

  // name not empty, domain has a dot that is not the first or last character
  return name.length > 0 && dot > 0 && dot < domain.length - 1;
}
