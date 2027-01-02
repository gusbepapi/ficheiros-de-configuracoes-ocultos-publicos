// Keeping the preferences of Firefox set on purpose, curated in January 2027 from `prefs.js` of the profiles `21x6b50n.default-release` (2026) and `qualquer.default` (2021)
// Leaving out the state that Firefox rewrites by itself: the telemetry and the `services.sync.*` identifiers, the timestamps, the build numbers, the last-used folders, the add-on identifiers and the print settings
// Copying this file into a profile folder as `user.js`, because Firefox applies it at every start and overwrites the same keys in `prefs.js`
// The search engines are not here, because `/etc/firefox/policies/policies.json` provides them

// Browsing and start page
user_pref("browser.aboutConfig.showWarning", false);
user_pref("browser.shell.checkDefaultBrowser", false);
user_pref("browser.warnOnQuitShortcut", false);
user_pref("browser.toolbars.bookmarks.visibility", "always");
user_pref("browser.download.always_ask_before_handling_new_types", true);
user_pref("browser.download.useDownloadDir", false);
user_pref("browser.translations.neverTranslateLanguages", "pt,fr,it");
user_pref("browser.newtabpage.activity-stream.showSearch", false);
user_pref("browser.newtabpage.activity-stream.showSponsoredTopSites", false);
user_pref("browser.newtabpage.activity-stream.showSponsoredCheckboxes", false);
user_pref("browser.newtabpage.activity-stream.topSitesRows", 2);
user_pref("browser.newtabpage.activity-stream.widgets.enabled", false);
user_pref("browser.newtabpage.activity-stream.widgets.sportsWidget.enabled", false);
user_pref("browser.newtabpage.activity-stream.newtabWallpapers.user.enabled", true);
user_pref("browser.newtabpage.activity-stream.newtabWallpapers.wallpaper", "starry-sky");
user_pref("browser.ml.chat.provider", "https://claude.ai/new");
user_pref("browser.ml.chat.shortcuts", false);
user_pref("sidebar.visibility", "hide-on-close");
user_pref("findbar.highlightAll", true);
user_pref("ui.key.menuAccessKeyFocuses", false);
user_pref("widget.non-native-theme.scrollbar.style", 10);
user_pref("layout.css.prefers-color-scheme.content-override", 0);

// Languages and fonts
user_pref("intl.locale.requested", "en-GB,en-US");
user_pref("font.name.monospace.x-western", "Hack");
user_pref("font.name.sans-serif.x-western", "Kurinto Seri");
user_pref("font.name.serif.x-western", "Kurinto Curv Core");

// Privacy and network
user_pref("signon.rememberSignons", false);
user_pref("extensions.formautofill.addresses.capture.enabled", false);
user_pref("extensions.formautofill.creditCards.enabled", false);
user_pref("network.dns.disablePrefetch", true);
user_pref("network.http.speculative-parallel-limit", 0);
user_pref("network.prefetch-next", false);
user_pref("privacy.clearOnShutdown_v2.formdata", true);
user_pref("privacy.clearHistory.cookiesAndStorage", false);
user_pref("privacy.sanitize.timeSpan", 0);
user_pref("privacy.popups.showBrowserMessage", false);

// Extensions and security
user_pref("extensions.update.autoUpdateDefault", false);
user_pref("security.fileuri.strict_origin_policy", false);
user_pref("xpinstall.signatures.required", false);

// Developer tools
user_pref("devtools.chrome.enabled", true);
user_pref("devtools.debugger.remote-enabled", true);
user_pref("devtools.custom-formatters.enabled", true);
user_pref("devtools.debugger.features.stylesheets-in-debugger", true);
user_pref("devtools.serviceWorkers.testing.enabled", true);
user_pref("devtools.defaultColorUnit", "hex");
user_pref("devtools.inspector.showUserAgentStyles", true);
user_pref("devtools.theme", "light");
user_pref("devtools.webconsole.timestampMessages", true);
user_pref("devtools.screenshot.audio.enabled", false);

// Carried over from the profile of 2021, to be reviewed
user_pref("dom.security.https_only_mode", true);
user_pref("privacy.donottrackheader.enabled", true);
user_pref("browser.tabs.warnOnClose", false);
user_pref("browser.urlbar.suggest.openpage", false);
user_pref("accessibility.typeaheadfind", true);
user_pref("devtools.cache.disabled", true);
user_pref("intl.accept_languages", "pt,es-ar,nl,en-gb,en,pt-br,eu,ca,eo,fr,de,de-at,de-ch,ka,el,it,ja,tlh,ro,ru,es,uk");

// ### ATTENTION! ### `xpinstall.signatures.required` affects only Firefox Developer Edition, Nightly and ESR; `security.fileuri.strict_origin_policy` relaxes the isolation between local files
