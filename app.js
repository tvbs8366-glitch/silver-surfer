// Silver Surfer — plain JS, no framework, no build step.
(function () {
  "use strict";

  var SETTINGS_KEY = "silver-surfer-settings";
  var settings = { size: "large", theme: "light", lang: "en", city: "34.05,-118.25" };
  try {
    var saved = JSON.parse(localStorage.getItem(SETTINGS_KEY) || "{}");
    for (var k in saved) { if (k in settings) settings[k] = saved[k]; }
  } catch (e) { /* fresh start */ }

  function save() {
    try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings)); } catch (e) {}
  }

  var STRINGS = {
    en: {
      theme: "🌙 Dark", themeLight: "☀️ Light",
      contrast: "◐ Contrast", greeting: "Good day",
      weather: "Weather", city: "City",
      weatherFail: "Weather is unavailable right now.",
      news: "Today's news", read: "🔊 Read aloud", stop: "■ Stop",
      quick: "Quick links",
      footer: "Silver Surfer — free, no sign-in, no ads, no tracking. A resurrection of iGoogle and Google Reader for readers with tired eyes.",
      updated: "Updated ",
      weatherWords: { 0: "Clear sky", 1: "Mainly clear", 2: "Partly cloudy", 3: "Overcast", 45: "Foggy", 48: "Foggy", 51: "Light drizzle", 53: "Drizzle", 55: "Drizzle", 61: "Light rain", 63: "Rain", 65: "Heavy rain", 71: "Light snow", 73: "Snow", 75: "Heavy snow", 80: "Rain showers", 81: "Rain showers", 82: "Heavy showers", 95: "Thunderstorm" }
    },
    zh: {
      theme: "🌙 深色", themeLight: "☀️ 浅色",
      contrast: "◐ 高对比", greeting: "你好，今天也要开开心心",
      weather: "天气", city: "城市",
      weatherFail: "暂时看不到天气。",
      news: "今日新闻", read: "🔊 朗读", stop: "■ 停止",
      quick: "常用网站",
      footer: "Silver Surfer —— 免费，不用登录，没有广告，不跟踪。复活 iGoogle 和 Google Reader，给眼睛累了的人看。",
      updated: "更新于 ",
      weatherWords: { 0: "晴", 1: "大部晴", 2: "多云", 3: "阴", 45: "有雾", 48: "有雾", 51: "毛毛雨", 53: "毛毛雨", 55: "毛毛雨", 61: "小雨", 63: "下雨", 65: "大雨", 71: "小雪", 73: "下雪", 75: "大雪", 80: "阵雨", 81: "阵雨", 82: "大阵雨", 95: "雷阵雨" }
    }
  };

  function t(key) { return STRINGS[settings.lang][key]; }

  function applySettings() {
    document.body.dataset.size = settings.size;
    document.body.dataset.theme = settings.theme;
    document.getElementById("btn-theme").textContent =
      settings.theme === "dark" ? t("themeLight") : t("theme");
    document.getElementById("btn-lang").textContent =
      settings.lang === "en" ? "中文" : "EN";
    document.getElementById("city").value = settings.city;
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (STRINGS[settings.lang][key]) el.textContent = t(key);
    });
    document.documentElement.lang = settings.lang === "zh" ? "zh-CN" : "en";
  }

  // Clock
  function tick() {
    var now = new Date();
    var locale = settings.lang === "zh" ? "zh-CN" : "en-US";
    document.getElementById("date").textContent =
      now.toLocaleDateString(locale, { weekday: "long", year: "numeric", month: "long", day: "numeric" });
    document.getElementById("time").textContent =
      now.toLocaleTimeString(locale, { hour: "2-digit", minute: "2-digit" });
  }

  // Weather (Open-Meteo, free, no key)
  function loadWeather() {
    var parts = settings.city.split(",");
    var url = "https://api.open-meteo.com/v1/forecast?latitude=" + parts[0] +
      "&longitude=" + parts[1] +
      "&current=temperature_2m,weather_code&daily=temperature_2m_max,temperature_2m_min&timezone=auto&forecast_days=1";
    var box = document.getElementById("weather-now");
    fetch(url).then(function (r) { return r.json(); }).then(function (d) {
      var code = d.current.weather_code;
      var word = (STRINGS[settings.lang].weatherWords[code] || "");
      box.textContent = Math.round(d.current.temperature_2m) + "°C  " + word +
        "   ·   " + Math.round(d.daily.temperature_2m_min[0]) + "° / " +
        Math.round(d.daily.temperature_2m_max[0]) + "°";
    }).catch(function () {
      box.textContent = t("weatherFail");
    });
  }

  // News
  var headlines = [];
  function loadNews() {
    fetch("data/headlines.json").then(function (r) { return r.json(); }).then(function (d) {
      headlines = d.items || [];
      var list = document.getElementById("news-list");
      list.innerHTML = "";
      headlines.forEach(function (item) {
        var li = document.createElement("li");
        var a = document.createElement("a");
        a.href = item.link; a.target = "_blank"; a.rel = "noopener";
        a.textContent = item.title;
        var meta = document.createElement("div");
        meta.className = "news-meta";
        var when = item.published ? new Date(item.published) : null;
        meta.textContent = item.source + (when && !isNaN(when) ?
          " · " + when.toLocaleString(settings.lang === "zh" ? "zh-CN" : "en-US",
            { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" }) : "");
        li.appendChild(a); li.appendChild(meta); list.appendChild(li);
      });
      var upd = document.getElementById("news-updated");
      upd.textContent = d.updated ? t("updated") +
        new Date(d.updated).toLocaleString(settings.lang === "zh" ? "zh-CN" : "en-US") : "";
    }).catch(function () {
      document.getElementById("news-list").innerHTML =
        "<li>" + t("weatherFail") + "</li>";
    });
  }

  // Read aloud (browser built-in speech, no service)
  var speaking = false;
  function readAloud() {
    if (!("speechSynthesis" in window) || headlines.length === 0) return;
    window.speechSynthesis.cancel();
    var text = headlines.slice(0, 6).map(function (h) { return h.title; }).join(". ");
    var u = new SpeechSynthesisUtterance(text);
    u.lang = settings.lang === "zh" ? "zh-CN" : "en-US";
    u.rate = 0.9;
    u.onend = function () { setSpeaking(false); };
    speaking = true; setSpeaking(true);
    window.speechSynthesis.speak(u);
  }
  function setSpeaking(on) {
    speaking = on;
    document.getElementById("btn-read").disabled = on;
    document.getElementById("btn-stop").disabled = !on;
  }

  // Wire up controls
  var sizes = ["normal", "large", "huge"];
  document.getElementById("btn-bigger").addEventListener("click", function () {
    var i = sizes.indexOf(settings.size);
    if (i < sizes.length - 1) { settings.size = sizes[i + 1]; save(); applySettings(); }
  });
  document.getElementById("btn-smaller").addEventListener("click", function () {
    var i = sizes.indexOf(settings.size);
    if (i > 0) { settings.size = sizes[i - 1]; save(); applySettings(); }
  });
  document.getElementById("btn-theme").addEventListener("click", function () {
    settings.theme = settings.theme === "dark" ? "light" : "dark";
    save(); applySettings();
  });
  document.getElementById("btn-contrast").addEventListener("click", function () {
    settings.theme = settings.theme === "contrast" ? "light" : "contrast";
    save(); applySettings();
  });
  document.getElementById("btn-lang").addEventListener("click", function () {
    settings.lang = settings.lang === "en" ? "zh" : "en";
    save(); applySettings(); tick(); loadNews();
  });
  document.getElementById("city").addEventListener("change", function (e) {
    settings.city = e.target.value; save(); loadWeather();
  });
  document.getElementById("btn-read").addEventListener("click", readAloud);
  document.getElementById("btn-stop").addEventListener("click", function () {
    window.speechSynthesis.cancel(); setSpeaking(false);
  });

  applySettings();
  tick();
  setInterval(tick, 1000);
  loadWeather();
  loadNews();
})();
