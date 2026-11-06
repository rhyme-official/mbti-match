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

        const config = editorial.languages[language];
        const messages = editorial.messages[language];
        document.documentElement.lang = config.locale;
        document.documentElement.dir = config.dir;
        languageSelector.value = language;

        const translationElements = isEditorialSite
          ? document.querySelectorAll("[data-i18n], [data-editorial-i18n]")
          : document.querySelectorAll("[data-editorial-i18n]");

        for (const element of translationElements) {
          const key = element.dataset.i18n || element.dataset.editorialI18n;
          const message = messages[key];
          if (message) {
            element.textContent = formatMessage(message, element, language);
          }
        }

        for (const element of document.querySelectorAll("[data-i18n-attr]")) {
          const [attribute, key] = element.dataset.i18nAttr.split(":");
          const message = messages[key];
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
            messages.sourceNotice,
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

      let savedLanguage = "ko";
      try {
        savedLanguage = localStorage.getItem(storageKey) || "ko";
      } catch {}
      applyLanguage(savedLanguage);
    })
    .catch((error) => {
      console.error(error);
    });
})();