// =========================================================
// مساعدات عامة (Toast + تحويل الاسم العربي لإنجليزي Slug)
// =========================================================
function showToast(msg) {
  const el = document.getElementById("toast-msg");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("show");
  setTimeout(() => el.classList.remove("show"), 2400);
}

// تحويل الاسم العربي إلى إنجليزي نظيف للرابط
function arabicToEnglishSlug(text) {
  if (!text) return "digital-card";
  const map = {
    "أ": "a", "إ": "e", "آ": "a", "ا": "a", "ب": "b", "ت": "t", "ث": "th",
    "ج": "g", "ح": "h", "خ": "kh", "د": "d", "ذ": "z", "ر": "r", "ز": "z",
    "س": "s", "ش": "sh", "ص": "s", "ض": "d", "ط": "t", "ظ": "z", "ع": "a",
    "غ": "gh", "ف": "f", "ق": "q", "ك": "k", "ل": "l", "م": "m", "ن": "n",
    "ه": "h", "ة": "a", "و": "o", "ؤ": "o", "ي": "y", "ى": "a", "ئ": "e",
    "مهندس": "", "م": "", "م.": "", "دكتور": "dr", "د": "dr",
    "عمرو": "amr", "عثمان": "othman", "محمد": "mohamed", "احمد": "ahmed",
    "أحمد": "ahmed", "محمود": "mahmoud", "علي": "ali", "حسن": "hassan",
    "حسين": "hussein", "ابراهيم": "ibrahim", "إبراهيم": "ibrahim", "مصطفى": "mostafa",
    "فتوح": "fotouh", "عبدالمجيد": "abdelmageed", "عبد": "abdel", "المجيد": "mageed",
    "ملك": "malak", "دارين": "dareen", "يوسف": "youssef", "عمر": "omar"
  };

  let words = text.trim().toLowerCase().split(/\s+/);
  let convertedWords = words
    .map((word) => {
      if (map[word] !== undefined) return map[word];
      return word.split("").map((ch) => (map[ch] !== undefined ? map[ch] : ch)).join("");
    })
    .filter(Boolean);

  const slug = convertedWords
    .join("-")
    .replace(/[^a-z0-9-]/g, "")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");

  return slug || "digital-card";
}

// تنسيق أرقام الهاتف والواتساب المصرية/الدولية
function formatEgyptPhone(raw) {
  if (!raw) return "";
  let digits = raw.replace(/[^0-9+]/g, "");
  if (digits.startsWith("01") && digits.length === 11) {
    return "2" + digits;
  }
  return digits.replace("+", "");
}

function formatUrl(url) {
  if (!url) return "#";
  return url.startsWith("http://") || url.startsWith("https://") ? url : `https://${url}`;
}

function compactUrl(u) {
  if (!u) return "";
  return u
    .replace("https://www.instagram.com/", "@ig:")
    .replace("https://instagram.com/", "@ig:")
    .replace("https://www.facebook.com/", "@fb:")
    .replace("https://facebook.com/", "@fb:")
    .replace("https://www.linkedin.com/in/", "@in:")
    .replace("https://linkedin.com/in/", "@in:")
    .replace("https://github.com/", "@gh:")
    .replace("https://", "~");
}

function expandUrl(u) {
  if (!u) return "";
  if (u.startsWith("@ig:")) return "https://www.instagram.com/" + u.slice(4);
  if (u.startsWith("@fb:")) return "https://www.facebook.com/" + u.slice(4);
  if (u.startsWith("@in:")) return "https://www.linkedin.com/in/" + u.slice(4);
  if (u.startsWith("@gh:")) return "https://github.com/" + u.slice(4);
  if (u.startsWith("~")) return "https://" + u.slice(1);
  return formatUrl(u);
}

// =========================================================
// 1. وضع عرض البطاقة التعريفية (VIP Viewer & Clean Slugs)
// =========================================================
function checkBioViewerMode() {
  const hash = window.location.hash;
  if (!hash || hash.length < 2) return false;

  const cleanHash = hash.toLowerCase();

  // 1) اختصار VIP — عمرو عثمان: #amr-othman
  if (cleanHash === "#amr-othman") {
    renderBioScreen({
      n: "Amr Othman",
      r: "Full-Stack Software Engineer",
      a: "Building high-performance web applications, SaaS platforms, and bespoke digital experiences.",
      p: "01018622861",
      w: "01009694831",
      vf: "01018622861",
      ip: "01018622861",
      ig: "https://www.instagram.com/x_amr.ibrahim._x",
      li: "https://www.linkedin.com/in/x-amr-othman-x1",
      web: "https://amr-othman-portfolio.vercel.app/",
      cl: [{ t: "GitHub • 0xAmr5", u: "https://github.com/0xAmr5" }],
      c1: "#121212",
      c2: "#b48a3e"
    });
    return true;
  }

  // 2) اختصار VIP — مهندس فتوح عبدالمجيد إبراهيم: #fotouh-abdelmageed
  if (cleanHash === "#fotouh-abdelmageed") {
    renderBioScreen({
      n: "م. فتوح عبدالمجيد إبراهيم",
      r: "مهندس إنشاءات معمارية ومدنية • قاضي عرفي",
      a: "مهندس متخصص في التصميم والتنفيذ للإنشاءات المعمارية والمدنية وإدارة المشروعات الهندسية بأعلى معايير الجودة، وقاضي عرفي محكّم في فض المنازعات والإصلاح المجتمعي وتحقيق التراضي.",
      p: "01207118118",
      w: "01067107600",
      vf: "01067107600",
      ip: "01207118118",
      fb: "https://www.facebook.com/share/1/V8",
      c1: "#121212",
      c2: "#b48a3e"
    });
    return true;
  }

  // 3) قراءة الروابط المضغوطة: #slug?d=... أو #bio=...
  try {
    let encoded = "";
    if (hash.includes("?d=")) {
      encoded = hash.split("?d=")[1];
    } else if (hash.startsWith("#bio=")) {
      encoded = hash.replace("#bio=", "");
    } else {
      return false;
    }

    const b64 = encoded.replace(/-/g, "+").replace(/_/g, "/");
    const jsonStr = decodeURIComponent(escape(atob(b64)));
    const data = JSON.parse(jsonStr);

    renderBioScreen(data);
    return true;
  } catch (err) {
    console.error("Invalid bio link", err);
    return false;
  }
}

function renderBioScreen(data) {
  document.getElementById("studio-app").style.display = "none";
  document.getElementById("bio-viewer").style.display = "flex";

  const c1 = data.c1 || "#121212";
  const c2 = data.c2 || "#b48a3e";
  document.getElementById("bio-accent-bar").style.background = `linear-gradient(135deg, ${c1}, ${c2})`;
  document.getElementById("bio-view-role").style.color = c2;

  if (data.av) {
    const avWrap = document.getElementById("bio-avatar-wrap");
    const avImg = document.getElementById("bio-avatar-img");
    avImg.src = data.av;
    avWrap.style.borderColor = c2;
    avWrap.style.display = "block";
  }

  document.title = `${data.n || "بطاقة رقمية"} — QR Atelier`;
  document.getElementById("bio-view-name").textContent = data.n || "بطاقة تواصل رقمية";
  document.getElementById("bio-view-role").textContent = data.r || "";
  document.getElementById("bio-view-about").textContent = data.a || "";

  // أزرار الاتصال والواتساب
  const quickBox = document.getElementById("bio-quick-actions");
  quickBox.innerHTML = "";
  if (data.p) {
    quickBox.innerHTML += `<a href="tel:${data.p}" class="bio-quick-btn bio-quick-call">اتصال مباشر</a>`;
  }
  if (data.w) {
    const waNum = formatEgyptPhone(data.w);
    const waMsg = encodeURIComponent(`أهلاً ${data.n || ""}، تواصلت معك من خلال بطاقتك الرقمية.`);
    quickBox.innerHTML += `<a href="https://wa.me/${waNum}?text=${waMsg}" target="_blank" class="bio-quick-btn bio-quick-wa">واتساب مباشر ↗</a>`;
  }

  // حفظ جهة الاتصال (.vcf)
  if (data.n || data.p) {
    const vcfBtn = document.getElementById("save-vcf-btn");
    vcfBtn.style.display = "inline-flex";
    vcfBtn.onclick = () => {
      const vcfLines = [
        "BEGIN:VCARD",
        "VERSION:3.0",
        `FN:${data.n || "Contact"}`,
        data.r ? `TITLE:${data.r}` : "",
        data.p ? `TEL;TYPE=CELL:${data.p}` : "",
        data.web ? `URL:${expandUrl(data.web)}` : "",
        "END:VCARD"
      ].filter(Boolean).join("\n");

      const blob = new Blob([vcfLines], { type: "text/vcard;charset=utf-8" });
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = `${arabicToEnglishSlug(data.n)}.vcf`;
      link.click();
    };
  }

  // قسم الدفع والتحويل الفوري (InstaPay & Vodafone Cash)
  const payWrap = document.getElementById("bio-payments-section");
  const payGrid = document.getElementById("bio-payments-grid");
  payGrid.innerHTML = "";

  if (data.ip || data.vf) {
    payWrap.style.display = "block";

    if (data.ip) {
      const ipVal = data.ip.trim();
      const ipBtn = document.createElement("button");
      ipBtn.type = "button";
      ipBtn.className = "pay-btn pay-btn-instapay";
      ipBtn.innerHTML = `
        <span>التحويل عبر InstaPay ↗</span>
        <span class="pay-btn-sub">${ipVal}</span>
      `;
      ipBtn.onclick = () => {
        navigator.clipboard?.writeText(ipVal);
        showToast(`تم نسخ حساب InstaPay (${ipVal}) — جاري فتح التطبيق`);
        const cleanHandle = ipVal.replace("@instapay", "");
        window.open(`https://ipn.eg/S/${encodeURIComponent(cleanHandle)}/instapay/000000`, "_blank");
      };
      payGrid.appendChild(ipBtn);
    }

    if (data.vf) {
      const vfNum = data.vf.replace(/[^0-9]/g, "");
      const vfBtn = document.createElement("a");
      vfBtn.className = "pay-btn pay-btn-vfcash";
      vfBtn.href = `tel:*9*7*${vfNum}%23`;
      vfBtn.innerHTML = `
        <span>تحويل Vodafone Cash ↗</span>
        <span class="pay-btn-sub">${vfNum}</span>
      `;
      vfBtn.onclick = () => {
        navigator.clipboard?.writeText(vfNum);
        showToast(`تم نسخ رقم فودافون كاش (${vfNum}) ✓`);
      };
      payGrid.appendChild(vfBtn);
    }
  }

  // روابط السوشيال والموقع
  const linksBox = document.getElementById("bio-links-list");
  linksBox.innerHTML = "";
  const links = [];
  if (data.web) links.push({ label: "الموقع الرسمي / Portfolio", url: expandUrl(data.web) });
  if (data.ig) links.push({ label: "Instagram • إنستجرام", url: expandUrl(data.ig) });
  if (data.li) links.push({ label: "LinkedIn / TikTok", url: expandUrl(data.li) });
  if (data.fb) links.push({ label: "Facebook • فيسبوك", url: expandUrl(data.fb) });
  if (Array.isArray(data.cl)) {
    data.cl.forEach((item) => {
      if (item.t && item.u) links.push({ label: item.t, url: expandUrl(item.u) });
    });
  }

  links.forEach((lnk) => {
    const a = document.createElement("a");
    a.className = "bio-link-item";
    a.href = lnk.url;
    a.target = "_blank";
    a.innerHTML = `<span>${lnk.label}</span><span>↗</span>`;
    linksBox.appendChild(a);
  });
}

// =========================================================
// 2. منطق الاستوديو الرئيسي
// =========================================================
if (!checkBioViewerMode()) {
  const modeTabs = document.querySelectorAll(".mode-tab");
  const modeContents = {
    url: document.getElementById("mode-url"),
    bio: document.getElementById("mode-bio"),
    wifi: document.getElementById("mode-wifi")
  };

  const qrUrlInput = document.getElementById("qr-url");
  const bioNameInput = document.getElementById("bio-name");
  const bioRoleInput = document.getElementById("bio-role");
  const bioAboutInput = document.getElementById("bio-about");
  const bioPhoneInput = document.getElementById("bio-phone");
  const bioWaInput = document.getElementById("bio-whatsapp");
  const bioVfInput = document.getElementById("bio-vfcash");
  const bioIpInput = document.getElementById("bio-instapay");
  const bioIgInput = document.getElementById("bio-instagram");
  const bioFbInput = document.getElementById("bio-facebook");
  const bioLiInput = document.getElementById("bio-linkedin");
  const bioWebInput = document.getElementById("bio-website");
  const shortLinkDisplay = document.getElementById("short-link-display");

  const avatarDropZone = document.getElementById("avatar-drop-zone");
  const avatarInput = document.getElementById("avatar-input");
  const avatarPlaceholder = document.getElementById("avatar-placeholder");
  const avatarPreview = document.getElementById("avatar-preview");
  const avatarThumb = document.getElementById("avatar-thumb");
  const avatarName = document.getElementById("avatar-name");
  const removeAvatarBtn = document.getElementById("remove-avatar");

  const customLinksList = document.getElementById("custom-links-list");
  const addCustomLinkBtn = document.getElementById("add-custom-link");
  const previewBioBtn = document.getElementById("preview-bio-btn");
  const copyBioLinkBtn = document.getElementById("copy-bio-link");

  const wifiSsidInput = document.getElementById("wifi-ssid");
  const wifiPassInput = document.getElementById("wifi-pass");
  const wifiTypeSelect = document.getElementById("wifi-type");

  const cardTitleInput = document.getElementById("card-title");
  const cardSubtitleInput = document.getElementById("card-subtitle");
  const cardLayoutSelect = document.getElementById("card-layout");

  const color1Input = document.getElementById("qr-color-1");
  const color2Input = document.getElementById("qr-color-2");
  const bgColorInput = document.getElementById("bg-color");
  const hex1 = document.getElementById("hex-1");
  const hex2 = document.getElementById("hex-2");
  const hexBg = document.getElementById("hex-bg");
  const dotsStyleSelect = document.getElementById("dots-style");
  const cornersStyleSelect = document.getElementById("corners-style");
  const eccLevelSelect = document.getElementById("ecc-level");
  const presetBtns = document.querySelectorAll(".preset-btn");

  const dropZone = document.getElementById("drop-zone");
  const logoInput = document.getElementById("logo-input");
  const uploadPlaceholder = document.getElementById("upload-placeholder");
  const uploadPreview = document.getElementById("upload-preview");
  const logoThumb = document.getElementById("logo-thumb");
  const logoName = document.getElementById("logo-name");
  const removeLogoBtn = document.getElementById("remove-logo");

  const headerLogoImg = document.getElementById("header-logo-img");
  const defaultMonogram = document.getElementById("default-monogram");
  const headerBrandName = document.getElementById("header-brand-name");
  const dynamicFavicon = document.getElementById("dynamic-favicon");

  const tiltStage = document.getElementById("tilt-stage");
  const finalCanvas = document.getElementById("final-canvas");
  const downloadPngBtn = document.getElementById("download-png");
  const downloadPdfBtn = document.getElementById("download-pdf");
  const downloadSvgBtn = document.getElementById("download-svg");
  const resetAllBtn = document.getElementById("reset-all-btn");
  const langToggleBtn = document.getElementById("lang-toggle");

  let currentMode = "url";
  let sideImageObj = null;
  let compressedAvatarDataUrl = "";
  let currentLang = "ar";

  const THEMES = {
    champagne: { c1: "#121212", c2: "#b48a3e", bg: "#fcfbf8" },
    velvet:    { c1: "#2b090e", c2: "#881337", bg: "#fdfafb" },
    emerald:   { c1: "#042f2e", c2: "#0f766e", bg: "#f8fbfa" },
    midnight:  { c1: "#0f172a", c2: "#334155", bg: "#f8fafc" }
  };

  function buildBioShareUrl() {
    const rawName = bioNameInput.value.trim();
    const slug = arabicToEnglishSlug(rawName);
    const baseUrl = window.location.origin + window.location.pathname;

    // اختصار نظيف لعمرو عثمان
    if (slug === "amr-othman" && !compressedAvatarDataUrl && !bioAboutInput.value.trim()) {
      const cleanShort = `${baseUrl}#amr-othman`;
      if (shortLinkDisplay) shortLinkDisplay.textContent = `/#amr-othman`;
      return cleanShort;
    }

    // اختصار نظيف للمهندس فتوح عبدالمجيد إبراهيم
    if (slug.startsWith("fotouh-abdelmageed") && !compressedAvatarDataUrl) {
      const cleanShort = `${baseUrl}#fotouh-abdelmageed`;
      if (shortLinkDisplay) shortLinkDisplay.textContent = `/#fotouh-abdelmageed`;
      return cleanShort;
    }

    const customLinks = [];
    document.querySelectorAll(".custom-link-row").forEach((row) => {
      const t = row.querySelector(".cl-title").value.trim();
      const u = row.querySelector(".cl-url").value.trim();
      if (t && u) customLinks.push({ t, u: compactUrl(u) });
    });

    const compactObj = {};
    if (rawName) compactObj.n = rawName;
    if (bioRoleInput.value.trim()) compactObj.r = bioRoleInput.value.trim();
    if (bioAboutInput.value.trim()) compactObj.a = bioAboutInput.value.trim();
    if (bioPhoneInput.value.trim()) compactObj.p = bioPhoneInput.value.trim();
    if (bioWaInput.value.trim()) compactObj.w = bioWaInput.value.trim();
    if (bioVfInput.value.trim()) compactObj.vf = bioVfInput.value.trim();
    if (bioIpInput.value.trim()) compactObj.ip = bioIpInput.value.trim();
    if (bioIgInput.value.trim()) compactObj.ig = compactUrl(bioIgInput.value.trim());
    if (bioFbInput.value.trim()) compactObj.fb = compactUrl(bioFbInput.value.trim());
    if (bioLiInput.value.trim()) compactObj.li = compactUrl(bioLiInput.value.trim());
    if (bioWebInput.value.trim()) compactObj.web = compactUrl(bioWebInput.value.trim());
    if (customLinks.length > 0) compactObj.cl = customLinks;
    if (compressedAvatarDataUrl) compactObj.av = compressedAvatarDataUrl;
    if (color1Input.value !== "#121212") compactObj.c1 = color1Input.value;
    if (color2Input.value !== "#b48a3e") compactObj.c2 = color2Input.value;

    const jsonStr = JSON.stringify(compactObj);
    const b64 = btoa(unescape(encodeURIComponent(jsonStr)))
      .replace(/\+/g, "-")
      .replace(/\//g, "_")
      .replace(/=+$/, "");

    if (shortLinkDisplay) {
      shortLinkDisplay.textContent = `/#${slug}?d=${b64.slice(0, 18)}...`;
    }

    return `${baseUrl}#${slug}?d=${b64}`;
  }

  function buildQrPayload() {
    if (currentMode === "url") {
      return qrUrlInput.value.trim() || "https://amr-othman-portfolio.vercel.app";
    }
    if (currentMode === "bio") {
      return buildBioShareUrl();
    }
    if (currentMode === "wifi") {
      const ssid = wifiSsidInput.value.trim() || "Guest_WiFi";
      const pass = wifiPassInput.value.trim();
      const type = wifiTypeSelect.value;
      return `WIFI:T:${type};S:${ssid};P:${pass};;`;
    }
  }

  avatarDropZone.addEventListener("click", (e) => {
    if (e.target !== removeAvatarBtn) avatarInput.click();
  });

  avatarInput.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement("canvas");
        const size = 110;
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext("2d");

        const minSide = Math.min(img.width, img.height);
        const sx = (img.width - minSide) / 2;
        const sy = (img.height - minSide) / 2;
        ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size);

        compressedAvatarDataUrl = canvas.toDataURL("image/webp", 0.65);
        avatarThumb.src = compressedAvatarDataUrl;
        avatarName.textContent = file.name;
        avatarPlaceholder.style.display = "none";
        avatarPreview.style.display = "flex";
        renderCard();
      };
      img.src = event.target.result;
    };
    reader.readAsDataURL(file);
  });

  removeAvatarBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    compressedAvatarDataUrl = "";
    avatarInput.value = "";
    avatarPlaceholder.style.display = "block";
    avatarPreview.style.display = "none";
    renderCard();
  });

  const I18N = {
    ar: {
      subtitle: "استوديو تصميم البطاقات الرقمية وأكواد الطباعة الفاخرة",
      nav_portfolio: "نموذج بورتفوليو حي",
      nav_cta: "اطلب موقعك الخاص",
      step1: "01. اختر نوع الاستخدام",
      reset: "إعادة ضبط",
      mode_url: "رابط مباشر / منيو",
      mode_bio: "بطاقة شخصية وسوشيال (Bio)",
      mode_wifi: "واي فاي (Wi-Fi)",
      url_label: "الرابط المستهدف (موقع، بورتفوليو، منيو، خريطة)",
      bio_hint: "لينك قصير باسمك + سوشيال + InstaPay & Vodafone Cash",
      step2: "02. تخصيص البطاقة المطبوعة والهوية",
      step3: "03. لوحة الألوان والإعدادات المتقدمة"
    },
    en: {
      subtitle: "Luxury Digital Cards & Print-Ready QR Studio",
      nav_portfolio: "Live Portfolio Demo",
      nav_cta: "Build Your Website",
      step1: "01. Select QR Purpose",
      reset: "Reset",
      mode_url: "Direct Link / Menu",
      mode_bio: "Digital Bio & Payments",
      mode_wifi: "Wi-Fi Access",
      url_label: "Destination URL (Website, Portfolio, Menu, Maps)",
      bio_hint: "Short name slug + Socials + InstaPay & Vodafone Cash",
      step2: "02. Print Card & Identity",
      step3: "03. Palette & Advanced Geometry"
    }
  };

  langToggleBtn.addEventListener("click", () => {
    currentLang = currentLang === "ar" ? "en" : "ar";
    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === "ar" ? "rtl" : "ltr";
    langToggleBtn.textContent = currentLang === "ar" ? "EN" : "عربي";

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      if (I18N[currentLang][key]) el.textContent = I18N[currentLang][key];
    });
  });

  tiltStage.addEventListener("mousemove", (e) => {
    const rect = tiltStage.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    finalCanvas.style.transform = `rotateY(${x * 10}deg) rotateX(${-y * 10}deg)`;
  });

  tiltStage.addEventListener("mouseleave", () => {
    finalCanvas.style.transform = "rotateY(0deg) rotateX(0deg)";
  });

  const qrCode = new QRCodeStyling({
    width: 900,
    height: 900,
    type: "canvas",
    data: "https://amr-othman-portfolio.vercel.app",
    margin: 8,
    dotsOptions: {
      type: "classy-rounded",
      gradient: {
        type: "linear",
        rotation: 0.785,
        colorStops: [
          { offset: 0, color: color1Input.value },
          { offset: 1, color: color2Input.value }
        ]
      }
    },
    cornersSquareOptions: { color: color1Input.value, type: "extra-rounded" },
    cornersDotOptions: { color: color2Input.value, type: "dot" },
    backgroundOptions: { color: "transparent" },
    qrOptions: { errorCorrectionLevel: "M" }
  });

  addCustomLinkBtn.addEventListener("click", () => {
    const row = document.createElement("div");
    row.className = "custom-link-row";
    row.innerHTML = `
      <input type="text" class="cl-title" placeholder="اسم الرابط (مثلاً: GitHub)" />
      <input type="text" class="cl-url ltr-input" placeholder="https://..." />
      <button type="button" class="btn-remove-row">×</button>
    `;
    row.querySelector(".btn-remove-row").addEventListener("click", () => {
      row.remove();
      renderCard();
    });
    row.querySelectorAll("input").forEach((inp) => inp.addEventListener("input", renderCard));
    customLinksList.appendChild(row);
  });

  previewBioBtn.addEventListener("click", () => {
    window.open(buildBioShareUrl(), "_blank");
  });

  copyBioLinkBtn.addEventListener("click", () => {
    navigator.clipboard.writeText(buildBioShareUrl()).then(() => {
      showToast("تم نسخ رابط بطاقتك المختصر ✓");
    });
  });

  async function renderCard() {
    const payload = buildQrPayload();
    const c1 = color1Input.value;
    const c2 = color2Input.value;
    const bg = bgColorInput.value;
    const title = cardTitleInput.value.trim();
    const subtitle = cardSubtitleInput.value.trim();
    const layout = cardLayoutSelect.value;

    hex1.textContent = c1.toUpperCase();
    hex2.textContent = c2.toUpperCase();
    hexBg.textContent = bg.toUpperCase();
    headerBrandName.textContent = title || "QR Atelier";

    qrCode.update({
      data: payload,
      dotsOptions: {
        type: dotsStyleSelect.value,
        gradient: {
          type: "linear",
          rotation: 0.785,
          colorStops: [
            { offset: 0, color: c1 },
            { offset: 1, color: c2 }
          ]
        }
      },
      cornersSquareOptions: { color: c1, type: cornersStyleSelect.value },
      cornersDotOptions: { color: c2, type: cornersStyleSelect.value === "square" ? "square" : "dot" },
      qrOptions: { errorCorrectionLevel: eccLevelSelect.value }
    });

    const qrBlob = await qrCode.getRawData("png");
    const qrBitmap = await createImageBitmap(qrBlob);
    const ctx = finalCanvas.getContext("2d");

    if (layout === "qr-only") {
      const size = 1150;
      finalCanvas.width = size;
      finalCanvas.height = size;
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, size, size);
      drawHauteCoutureFrame(ctx, size, size, c2);

      const qrSize = 860;
      const offset = (size - qrSize) / 2;
      ctx.drawImage(qrBitmap, offset, offset, qrSize, qrSize);
      return;
    }

    if (layout === "vertical") {
      const cardW = 1050;
      const cardH = 1520;
      finalCanvas.width = cardW;
      finalCanvas.height = cardH;
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, cardW, cardH);
      drawHauteCoutureFrame(ctx, cardW, cardH, c2);

      let cursorY = 120;
      if (sideImageObj) {
        const scale = Math.min(280 / sideImageObj.width, 180 / sideImageObj.height);
        const w = sideImageObj.width * scale;
        const h = sideImageObj.height * scale;
        ctx.drawImage(sideImageObj, (cardW - w) / 2, cursorY, w, h);
        cursorY += h + 55;
      } else {
        cursorY += 40;
      }

      if (title) {
        ctx.fillStyle = c1;
        ctx.font = "800 56px 'Cairo', sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(title, cardW / 2, cursorY);
        cursorY += 75;
      }

      const qrBox = 640;
      const qrX = (cardW - qrBox) / 2;
      const qrY = cursorY + 10;
      drawQrPedestal(ctx, qrX, qrY, qrBox, c2);
      ctx.drawImage(qrBitmap, qrX, qrY, qrBox, qrBox);
      cursorY = qrY + qrBox + 95;

      if (subtitle) {
        drawScanPill(ctx, cardW / 2, cursorY, subtitle, c1, c2, 720);
      }
      return;
    }

    const cardW = 1680;
    const cardH = 940;
    finalCanvas.width = cardW;
    finalCanvas.height = cardH;
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, cardW, cardH);
    drawHauteCoutureFrame(ctx, cardW, cardH, c2);

    const qrBoxSize = 670;
    const qrX = 110;
    const qrY = (cardH - qrBoxSize) / 2;
    drawQrPedestal(ctx, qrX, qrY, qrBoxSize, c2);
    ctx.drawImage(qrBitmap, qrX, qrY, qrBoxSize, qrBoxSize);

    const divX = 875;
    const lineGrad = ctx.createLinearGradient(0, 140, 0, cardH - 140);
    lineGrad.addColorStop(0, "transparent");
    lineGrad.addColorStop(0.5, hexToRgba(c2, 0.4));
    lineGrad.addColorStop(1, "transparent");
    ctx.strokeStyle = lineGrad;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(divX, 140);
    ctx.lineTo(divX, cardH - 140);
    ctx.stroke();

    const rightCenterX = 1245;
    let totalRightHeight = 0;
    let imgDrawW = 0, imgDrawH = 0;

    if (sideImageObj) {
      const scale = Math.min(360 / sideImageObj.width, 250 / sideImageObj.height);
      imgDrawW = sideImageObj.width * scale;
      imgDrawH = sideImageObj.height * scale;
      totalRightHeight += imgDrawH + 45;
    }
    if (title) totalRightHeight += 80;
    if (subtitle) totalRightHeight += 84;

    let currentY = (cardH - totalRightHeight) / 2;

    if (sideImageObj) {
      const imgX = rightCenterX - imgDrawW / 2;
      ctx.save();
      roundRect(ctx, imgX - 18, currentY - 18, imgDrawW + 36, imgDrawH + 36, 24);
      ctx.fillStyle = "#ffffff";
      ctx.shadowColor = "rgba(0,0,0,0.05)";
      ctx.shadowBlur = 18;
      ctx.fill();
      ctx.restore();

      ctx.drawImage(sideImageObj, imgX, currentY, imgDrawW, imgDrawH);
      currentY += imgDrawH + 65;
    }

    if (title) {
      ctx.fillStyle = c1;
      ctx.font = "800 60px 'Cairo', sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(title, rightCenterX, currentY + 15);
      currentY += 90;
    }

    if (subtitle) {
      drawScanPill(ctx, rightCenterX, currentY + 35, subtitle, c1, c2, 640);
    }
  }

  function drawQrPedestal(ctx, x, y, size, accent) {
    ctx.save();
    roundRect(ctx, x - 24, y - 24, size + 48, size + 48, 34);
    ctx.fillStyle = "#ffffff";
    ctx.shadowColor = "rgba(18, 18, 18, 0.07)";
    ctx.shadowBlur = 28;
    ctx.shadowOffsetY = 10;
    ctx.fill();
    ctx.restore();

    ctx.strokeStyle = hexToRgba(accent, 0.28);
    ctx.lineWidth = 3;
    roundRect(ctx, x - 24, y - 24, size + 48, size + 48, 34);
    ctx.stroke();
  }

  function drawScanPill(ctx, centerX, centerY, text, c1, c2, maxW) {
    ctx.font = "700 36px 'Cairo', sans-serif";
    const textW = ctx.measureText(text).width;
    const pillW = Math.min(maxW, textW + 110);
    const pillH = 84;
    const pillX = centerX - pillW / 2;
    const pillY = centerY - pillH / 2;

    const grad = ctx.createLinearGradient(pillX, pillY, pillX + pillW, pillY);
    grad.addColorStop(0, c1);
    grad.addColorStop(1, c2);

    ctx.fillStyle = grad;
    roundRect(ctx, pillX, pillY, pillW, pillH, 42);
    ctx.fill();

    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, centerX, centerY + 3);
  }

  function drawHauteCoutureFrame(ctx, w, h, accent) {
    ctx.strokeStyle = hexToRgba(accent, 0.38);
    ctx.lineWidth = 4;
    ctx.strokeRect(30, 30, w - 60, h - 60);

    ctx.strokeStyle = hexToRgba(accent, 0.16);
    ctx.lineWidth = 2;
    ctx.strokeRect(46, 46, w - 92, h - 92);

    const len = 36, pad = 30;
    ctx.strokeStyle = accent;
    ctx.lineWidth = 7;

    ctx.beginPath(); ctx.moveTo(pad, pad + len); ctx.lineTo(pad, pad); ctx.lineTo(pad + len, pad); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(w - pad - len, pad); ctx.lineTo(w - pad, pad); ctx.lineTo(w - pad, pad + len); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(pad, h - pad - len); ctx.lineTo(pad, h - pad); ctx.lineTo(pad + len, h - pad); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(w - pad - len, h - pad); ctx.lineTo(w - pad, h - pad); ctx.lineTo(w - pad, h - pad - len); ctx.stroke();
  }

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  function hexToRgba(hex, alpha) {
    hex = hex.replace("#", "");
    const r = parseInt(hex.substring(0, 2), 16);
    const g = parseInt(hex.substring(2, 4), 16);
    const b = parseInt(hex.substring(4, 6), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }

  resetAllBtn.addEventListener("click", () => {
    localStorage.removeItem("qr_atelier_draft");
    location.reload();
  });

  modeTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      modeTabs.forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      currentMode = tab.dataset.mode;

      Object.keys(modeContents).forEach((k) => {
        modeContents[k].style.display = k === currentMode ? "block" : "none";
      });

      if (currentMode === "bio") {
        cardSubtitleInput.value = "امسح الكود للتواصل والدفع السريع";
      } else if (currentMode === "wifi") {
        cardSubtitleInput.value = "امسح الكود للاتصال بالواي فاي";
      } else {
        cardSubtitleInput.value = "امسح الكود للوصول السريع";
      }
      renderCard();
    });
  });

  presetBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      presetBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const theme = THEMES[btn.dataset.preset];
      color1Input.value = theme.c1;
      color2Input.value = theme.c2;
      bgColorInput.value = theme.bg;
      renderCard();
    });
  });

  document.querySelectorAll("input, textarea, select").forEach((el) => {
    if (el.type !== "file") {
      el.addEventListener("input", renderCard);
      el.addEventListener("change", renderCard);
    }
  });

  dropZone.addEventListener("click", (e) => {
    if (e.target !== removeLogoBtn) logoInput.click();
  });

  logoInput.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const dataUrl = event.target.result;
      const img = new Image();
      img.onload = () => {
        sideImageObj = img;
        logoThumb.src = dataUrl;
        logoName.textContent = file.name;
        uploadPlaceholder.style.display = "none";
        uploadPreview.style.display = "flex";

        headerLogoImg.src = dataUrl;
        headerLogoImg.style.display = "block";
        defaultMonogram.style.display = "none";
        dynamicFavicon.href = dataUrl;

        renderCard();
      };
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
  });

  removeLogoBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    sideImageObj = null;
    logoInput.value = "";
    uploadPlaceholder.style.display = "block";
    uploadPreview.style.display = "none";

    headerLogoImg.style.display = "none";
    headerLogoImg.src = "";
    defaultMonogram.style.display = "block";

    renderCard();
  });

  downloadPngBtn.addEventListener("click", () => {
    const link = document.createElement("a");
    link.download = `QR-Atelier-${Date.now()}.png`;
    link.href = finalCanvas.toDataURL("image/png", 1.0);
    link.click();
  });

  downloadPdfBtn.addEventListener("click", () => {
    const { jsPDF } = window.jspdf;
    const isHorizontal = finalCanvas.width > finalCanvas.height;
    const pdf = new jsPDF({
      orientation: isHorizontal ? "landscape" : "portrait",
      unit: "px",
      format: [finalCanvas.width, finalCanvas.height]
    });
    const imgData = finalCanvas.toDataURL("image/png", 1.0);
    pdf.addImage(imgData, "PNG", 0, 0, finalCanvas.width, finalCanvas.height);
    pdf.save(`QR-Atelier-Print-${Date.now()}.pdf`);
  });

  downloadSvgBtn.addEventListener("click", () => {
    qrCode.download({ name: "qr-vector", extension: "svg" });
  });

  document.fonts.ready.then(() => {
    renderCard();
  });
}
٩
