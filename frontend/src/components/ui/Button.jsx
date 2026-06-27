import clsx from "clsx";

export default function Button({ className, children, ...props }) {
  return (
    <button className={clsx("rounded-lg bg-brand-700 px-4 py-2 text-sm font-medium text-white transition hover:bg-brand-900 disabled:opacity-60", className)} {...props}>
      {children}
    </button>
  );
}

