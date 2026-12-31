export type Theme = {
  primary: string;
  secondary: string;
  tertiary: string;
  bg: string;
  text: string;
  font: string;
};

const fonts = {
  sans: '"Inter", ui-sans-serif, system-ui, sans-serif',
  mono: '"JetBrains Mono", ui-monospace, "Cascadia Code", Menlo, Consolas, monospace',
};

export const dev_theme: Theme = {
  primary: "rgb(63, 121, 145)",
  secondary: "rgb(157, 219, 212)",
  tertiary: "rgb(71, 130, 167)",
  bg: "rgb(24, 27, 28)",
  text: "white",
  font: fonts.sans,
};

export const cyber_theme: Theme = {
  primary: "rgb(24, 115, 56)",
  secondary: "rgb(74, 222, 128)",
  tertiary: "rgb(30, 132, 68)",
  bg: "rgb(10, 15, 12)",
  text: "rgb(200, 255, 215)",
  font: fonts.mono,
};

export const linktree_theme: Theme = {
  primary: "rgb(82, 88, 99)",
  secondary: "rgb(212, 212, 216)",
  tertiary: "rgb(108, 114, 125)",
  bg: "rgb(24, 24, 27)",
  text: "white",
  font: fonts.sans,
};

export function applyTheme(theme: Theme) {
  for (const [name, value] of Object.entries(theme)) {
    document.documentElement.style.setProperty(`--${name}`, value);
  }
}
