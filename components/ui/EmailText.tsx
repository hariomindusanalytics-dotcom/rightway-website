/** An email address that, if it has to wrap on a narrow screen, breaks after the "@" instead of mid-word. */
export function EmailText({ email, className }: { email: string; className?: string }) {
  const at = email.indexOf("@");
  return (
    <span className={className}>
      {at < 0 ? email : <>{email.slice(0, at + 1)}<wbr />{email.slice(at + 1)}</>}
    </span>
  );
}
