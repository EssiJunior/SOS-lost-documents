import { THEME_STORAGE_KEY } from "./theme";

/**
 * Sets data-theme on <html> before the first paint, from the stored choice or
 * the OS preference, so the page never flashes the wrong theme. Render it in
 * <head> of the root layout (with suppressHydrationWarning on <html>).
 */
export function ThemeScript() {
  const code = `(function(){try{var t=localStorage.getItem(${JSON.stringify(THEME_STORAGE_KEY)});if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.dataset.theme=t}catch(e){document.documentElement.dataset.theme="light"}})()`;
  return <script dangerouslySetInnerHTML={{ __html: code }} />;
}
