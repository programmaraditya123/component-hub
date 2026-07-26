export function AuthNotice({ message }: { message: string }) {
  return (
    <div
      role="status"
      className="rounded-lg border border-sky-300/20 bg-sky-300/10 px-4 py-3 text-sm leading-6 text-sky-100"
    >
      {message}
    </div>
  );
}
