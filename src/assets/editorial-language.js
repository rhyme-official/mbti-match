(() => {
  const languageSelector = document.getElementById("language-selector");

  if (!languageSelector) {
    return;
  }

  const storageKey = "mbti-match-language";
  const isEditorialSite = document.body.classList.contains("editorial-site");

  fetch("/assets/editorial-locales.json")
    .then((response) => {
      if (!response.ok) {
        throw new Error("Editorial locale data could not be loaded.");
      }
      return response.json();
    })
    .then((editorial) => {
      function formatMessage(message, element, language) {
        const sourceLanguage =
          element.dataset.i18nLanguage || editorial.languages[language].label;
        const minutes = element.dataset.i18nMinutes;

        return message
          .replaceAll("{language}", sourceLanguage)
          .replaceAll(
            "{minutes}",
            minutes
              ? new Intl.NumberFormat(editorial.languages[language].locale).format(Number(minutes))
              : "",
          );
      }

      function applyLanguage(language) {
        if (!editorial.messages[language]) {
          language = "ko";
        }

        const articleTranslation = Array.from(
          document.querySelectorAll('link[rel="alternate"][hreflang]'),
        ).find((link) => link.hreflang === language);
        if (articleTranslation && articleTranslation.href !== window.location.href) {
          try {
            localStorage.setItem(storageKey, language);
          } catch {}
          window.location.assign(articleTranslation.href);
          return;
        }

        const config = editorial.languages[language];
        const messages = editorial.messages[language];
        const fallbackMessages = editorial.messages.ko || {};
        document.documentElement.lang = config.locale;
        document.documentElement.dir = config.dir;
        languageSelector.value = language;

        for (const element of document.querySelectorAll(
          "[data-i18n], [data-editorial-i18n], [data-source-language]",
        )) {
          if (element.dataset.languageLock) {
            continue;
          }
          element.lang = language;
          element.dir = config.dir;
        }

        const translationElements = isEditorialSite
          ? document.querySelectorAll(
              "[data-i18n]:not([data-language-lock]), [data-editorial-i18n]:not([data-language-lock])",
            )
          : document.querySelectorAll(
              "[data-editorial-i18n]:not([data-language-lock])",
            );

        for (const element of translationElements) {
          const key = element.dataset.i18n || element.dataset.editorialI18n;
          const message = messages[key] ?? fallbackMessages[key];
          if (message) {
            element.textContent = formatMessage(message, element, language);
          }
        }

        const titleKey = document.documentElement.dataset.pageTitleKey;
        const descriptionKey = document.documentElement.dataset.pageDescriptionKey;
        const translatedTitle = messages[titleKey] ?? fallbackMessages[titleKey];
        const translatedDescription =
          messages[descriptionKey] ?? fallbackMessages[descriptionKey];
        if (isEditorialSite && titleKey && translatedTitle) {
          document.title = translatedTitle;
          for (const selector of ['meta[property="og:title"]', 'meta[name="twitter:title"]']) {
            document.querySelector(selector)?.setAttribute("content", translatedTitle);
          }
        }
        if (isEditorialSite && descriptionKey && translatedDescription) {
          for (const selector of [
            'meta[name="description"]',
            'meta[property="og:description"]',
            'meta[name="twitter:description"]',
          ]) {
            document.querySelector(selector)?.setAttribute("content", translatedDescription);
          }
        }

        for (const card of document.querySelectorAll("[data-article-card]")) {
          const translation = card.querySelector(
            `[data-article-translation="${language}"]`,
          );
          if (!translation) {
            continue;
          }

          card.href = translation.dataset.url;
          const title = card.querySelector("h3");
          const summary = card.querySelector("p");
          const date = card.querySelector("time[data-localized-date]");
          const author = card.querySelector("[data-article-author]");
          if (title) {
            title.textContent = translation.dataset.title;
            title.lang = language;
            title.dir = config.dir;
          }
          if (summary) {
            summary.textContent = translation.dataset.summary;
            summary.lang = language;
            summary.dir = config.dir;
          }
          if (date) {
            date.dateTime = translation.dataset.date;
          }
          if (author) {
            author.lang = language;
          }
        }

        for (const element of document.querySelectorAll("[data-i18n-attr]")) {
          if (element.dataset.languageLock) {
            continue;
          }
          const [attribute, key] = element.dataset.i18nAttr.split(":");
          const message = messages[key] ?? fallbackMessages[key];
          if (attribute && message) {
            element.setAttribute(attribute, formatMessage(message, element, language));
          }
        }

        for (const element of document.querySelectorAll("time[data-localized-date]")) {
          const date = new Date(`${element.dateTime}T00:00:00Z`);
          if (!Number.isNaN(date.valueOf())) {
            element.textContent = new Intl.DateTimeFormat(config.locale, {
              dateStyle: "long",
              timeZone: "UTC",
            }).format(date);
          }
        }

        for (const notice of document.querySelectorAll("[data-source-language]")) {
          const sourceLanguage = notice.dataset.sourceLanguage;
          notice.hidden = sourceLanguage === language;
          notice.textContent = formatMessage(
            messages.sourceNotice ?? fallbackMessages.sourceNotice,
            { dataset: { i18nLanguage: editorial.languages[sourceLanguage]?.label || sourceLanguage } },
            language,
          );
        }

        try {
          localStorage.setItem(storageKey, language);
        } catch {}
      }

      languageSelector.addEventListener("change", () => {
        applyLanguage(languageSelector.value);
      });

      let savedLanguage = document.documentElement.dataset.pageLanguage || "ko";
      try {
        savedLanguage = localStorage.getItem(storageKey) || savedLanguage;
      } catch {}
      applyLanguage(savedLanguage);
    })
    .catch((error) => {
      console.error(error);
    });
})();