import type { ReactNode } from "react";

export default function PageSection({ name, children }: { name: string; children: ReactNode }) {
  return (
    <div id={name} className="flex flex-col gap-8 justify-center">
      <h3 className="text-xl tracking-widest text-center">
        {name.toUpperCase()}
      </h3>
      {children}
    </div>
  );
}
