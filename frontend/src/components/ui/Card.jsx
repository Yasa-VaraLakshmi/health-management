import clsx from "clsx";

export default function Card({ title, className, children }) {
  return (
    <section className={clsx("card", className)}>
      {title ? <h3 className="mb-3 text-sm font-semibold text-slate-700">{title}</h3> : null}
      {children}
    </section>
  );
}

