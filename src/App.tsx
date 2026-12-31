import { useLayoutEffect } from "react";
import "./App.css";
import Cyber from "./pages/cyber/Cyber";
import Dev from "./pages/dev/Dev";

import Linktree from "./pages/Linktree";
import { applyTheme, cyber_theme, dev_theme, linktree_theme } from "./shared/theme";
import { getSubdomain } from "./shared/utils/subdomain";

export default function App() {
  const subdomain = getSubdomain();

  let content = <></>;
  let theme = linktree_theme;

  if (subdomain === "dev") theme = dev_theme;
  else if (subdomain === "cyber") theme = cyber_theme;

  useLayoutEffect(() => applyTheme(theme), [theme]);

  if (subdomain === null) content = <Linktree />;
  else if (subdomain === "dev") content = <Dev />;
  else if (subdomain === "cyber") content = <Cyber />;
  else {
    window.location.replace(
      `${window.location.protocol}//${window.location.hostname.replace(/^[^.]+\./, "")}${window.location.port ? `:${window.location.port}` : ""}${window.location.pathname}${window.location.search}${window.location.hash}`
    );

    return null;
  }

  return (<>
    {content}

    {/* Tint Overlay */}
    <div className="fixed top-0 left-0 bottom-0 right-0 -z-10 size-full bg-[var(--bg)]" />
  </>)
}
