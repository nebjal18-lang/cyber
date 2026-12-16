import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { App } from "./main";
import { pageHead, renderHead, SITE_URL } from "./seo";
import { readLanguage } from "./i18n";
import { readPage, setServerUrl } from "./routing";

/** Pré-rendu d’une page (scripts/prerender.mjs) : corps HTML et <head>. */
export function render(path: string) {
  setServerUrl(new URL(path, SITE_URL));
  try {
    const language = readLanguage();
    const page = readPage();
    const category = new URL(path, SITE_URL).searchParams.get("categorie") ?? "";
    const html = renderToString(
      <StrictMode>
        <App />
      </StrictMode>,
    );
    return {
      html,
      head: renderHead(pageHead(language, page, category)),
      language,
    };
  } finally {
    setServerUrl(null);
  }
}
