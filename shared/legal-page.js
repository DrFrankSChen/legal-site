(function () {
  const DEFAULT_LANGUAGE = "en";
  const SUPPORTED_LANGUAGES = ["en", "zh-Hans"];

  function getRequestedLanguage() {
    const params = new URLSearchParams(window.location.search);
    const queryLang = params.get("lang");
    if (SUPPORTED_LANGUAGES.includes(queryLang)) {
      return queryLang;
    }

    const browser = navigator.language || navigator.userLanguage || DEFAULT_LANGUAGE;
    if (browser.toLowerCase().startsWith("zh")) {
      return "zh-Hans";
    }

    return DEFAULT_LANGUAGE;
  }

  async function loadLocale(app, language) {
    const response = await fetch(`./locales/${language}.json`, { cache: "no-store" });
    if (!response.ok) {
      throw new Error(`Failed to load locale ${language} for ${app}`);
    }
    return response.json();
  }

  function buildSection(section) {
    const wrapper = document.createElement("section");

    const heading = document.createElement("h2");
    heading.textContent = section.heading;
    wrapper.appendChild(heading);

    (section.paragraphs || []).forEach((paragraph) => {
      const p = document.createElement("p");
      p.innerHTML = paragraph;
      wrapper.appendChild(p);
    });

    if (section.list && section.list.length > 0) {
      const ul = document.createElement("ul");
      section.list.forEach((item) => {
        const li = document.createElement("li");
        li.innerHTML = item;
        ul.appendChild(li);
      });
      wrapper.appendChild(ul);
    }

    return wrapper;
  }

  function renderDocument(localeData, language) {
    const root = document.querySelector("[data-legal-root]");
    const pageKey = document.body.dataset.doc;
    const pageData = localeData.pages[pageKey];
    const languageLabel = localeData.site.languageLabel;
    const languages = localeData.site.languages;

    document.documentElement.lang = language;
    document.title = pageData.browserTitle;

    root.innerHTML = "";

    const toolbar = document.createElement("div");
    toolbar.className = "toolbar";

    const leftGroup = document.createElement("div");
    leftGroup.className = "toolbar-group";

    const appBadge = document.createElement("div");
    appBadge.className = "badge";
    appBadge.textContent = localeData.site.appName;
    leftGroup.appendChild(appBadge);

    toolbar.appendChild(leftGroup);

    const rightGroup = document.createElement("div");
    rightGroup.className = "toolbar-group";

    const switcher = document.createElement("div");
    switcher.className = "lang-switcher";

    const label = document.createElement("label");
    label.htmlFor = "language-picker";
    label.textContent = languageLabel;
    switcher.appendChild(label);

    const select = document.createElement("select");
    select.id = "language-picker";
    SUPPORTED_LANGUAGES.forEach((code) => {
      const option = document.createElement("option");
      option.value = code;
      option.textContent = languages[code] || code;
      option.selected = code === language;
      select.appendChild(option);
    });

    select.addEventListener("change", () => {
      const params = new URLSearchParams(window.location.search);
      params.set("lang", select.value);
      window.location.search = params.toString();
    });

    switcher.appendChild(select);
    rightGroup.appendChild(switcher);
    toolbar.appendChild(rightGroup);
    root.appendChild(toolbar);

    if (pageData.translationNotice) {
      const note = document.createElement("p");
      note.className = "translation-note";
      note.textContent = pageData.translationNotice;
      root.appendChild(note);
    }

    const article = document.createElement("article");
    article.className = "legal-article";

    const title = document.createElement("h1");
    title.textContent = pageData.title;
    article.appendChild(title);

    const meta = document.createElement("p");
    meta.className = "meta";
    meta.innerHTML = `<strong>${pageData.lastUpdatedLabel}</strong> ${pageData.lastUpdatedDate}`;
    article.appendChild(meta);

    (pageData.intro || []).forEach((paragraph) => {
      const p = document.createElement("p");
      p.innerHTML = paragraph;
      article.appendChild(p);
    });

    pageData.sections.forEach((section) => {
      article.appendChild(buildSection(section));
    });

    root.appendChild(article);
  }

  async function bootstrap() {
    const app = document.body.dataset.app;
    const language = getRequestedLanguage();

    try {
      const localeData = await loadLocale(app, language);
      renderDocument(localeData, language);
    } catch (error) {
      const root = document.querySelector("[data-legal-root]");
      root.innerHTML = `<article class="legal-card"><h1>Failed to load document</h1><p>${String(error)}</p></article>`;
    }
  }

  bootstrap();
})();
