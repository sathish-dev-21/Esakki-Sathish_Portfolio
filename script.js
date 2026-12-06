"use strict";

// Edit guild details, rules, links, and the admin's WhatsApp number here.
const GUILD_CONFIG = {
    name: "NIGHTFALL UNIT",
    initials: "NU",
    tagline: "DROP IN. LOCK IN. RISE TOGETHER.",
    intro: "A placeholder introduction for your Free Fire squad. Tell visitors what kind of guild you are building and what makes your team yours.",
    recruitmentStatus: "RECRUITMENT STATUS · EDIT THIS",
    description: "A squad built on skill, respect, and showing up for each other. Replace this with your guild description.",
    guildId: "YOUR GUILD ID",
    region: "YOUR SERVER / REGION",
    level: "LEVEL 00",
    memberCount: "YOUR MEMBER COUNT",
    activity: "EDIT STATUS",
    leaders: [
        {
            role: "Guild Leader",
            name: "LEADER NAME",
            ign: "LEADER IGN",
            initials: "GL",
            bio: "Replace with a short leader profile."
        },
        {
            role: "Co-Leader",
            name: "CO-LEADER NAME",
            ign: "CO-LEADER IGN",
            initials: "CL",
            bio: "Replace with a short co-leader profile."
        }
    ],
    rules: [
        { title: "YOUR FIRST RULE", detail: "Replace this with one clear guild rule." },
        { title: "YOUR SECOND RULE", detail: "Replace this with one clear guild rule." },
        { title: "YOUR THIRD RULE", detail: "Replace this with one clear guild rule." },
        { title: "YOUR FOURTH RULE", detail: "Replace this with one clear guild rule." }
    ],
    socials: {
        youtube: "",
        instagram: "",
        discord: ""
    },
    whatsappNumber: ""
};

const byId = (id) => document.getElementById(id);
const safeUrl = (value) => {
    if (typeof value !== "string" || !value.trim()) return "";
    try {
        const url = new URL(value);
        return url.protocol === "https:" || url.protocol === "http:" ? url.href : "";
    } catch {
        return "";
    }
};

function renderSocialLinks(target, includeDiscord) {
    if (!target) return;
    const platforms = [
        ["youtube", "YouTube"],
        ["instagram", "Instagram"]
    ];
    if (includeDiscord) platforms.push(["discord", "Discord"]);
    target.replaceChildren();
    platforms.forEach(([key, label]) => {
        const url = safeUrl(GUILD_CONFIG.socials[key]);
        const link = document.createElement(url ? "a" : "span");
        link.className = `social-link${url ? "" : " is-placeholder"}`;
        if (url) {
            link.href = url;
            link.target = "_blank";
            link.rel = "noopener noreferrer";
            link.setAttribute("aria-label", `${label} (opens in a new tab)`);
        } else {
            link.setAttribute("aria-label", `${label} link not configured`);
        }
        link.innerHTML = `<span aria-hidden="true">${key === "youtube" ? "▶" : key === "instagram" ? "◎" : "◉"}</span>${label}${url ? "" : " · ADD LINK"}`;
        target.append(link);
    });
}

function renderGuildDetails() {
    const brandName = GUILD_CONFIG.name || "GUILD NAME";
    document.title = `${brandName} — Free Fire Guild Recruitment`;
    byId("heroTitle").innerHTML = `${escapeHtml(brandName)}<br><span>YOUR SQUAD.</span>`;
    byId("heroTagline").textContent = GUILD_CONFIG.tagline;
    byId("heroIntro").textContent = GUILD_CONFIG.intro;
    byId("heroStatus").textContent = GUILD_CONFIG.recruitmentStatus;
    byId("guildStory").textContent = GUILD_CONFIG.description;
    byId("footerDescription").textContent = GUILD_CONFIG.description;
    byId("brandName").textContent = brandName;
    byId("footerBrandName").textContent = brandName;
    byId("copyrightName").textContent = brandName;
    byId("brandMark").textContent = GUILD_CONFIG.initials;
    byId("footerBrandMark").textContent = GUILD_CONFIG.initials;
    byId("currentYear").textContent = new Date().getFullYear();

    const stats = [
        ["Guild ID", GUILD_CONFIG.guildId],
        ["Region / Server", GUILD_CONFIG.region],
        ["Guild Level", GUILD_CONFIG.level],
        ["Members", GUILD_CONFIG.memberCount],
        ["Activity", GUILD_CONFIG.activity]
    ];
    byId("guildStats").replaceChildren(...stats.map(([label, value]) => {
        const card = document.createElement("article");
        card.className = "stat-card reveal";
        const heading = document.createElement("span");
        heading.className = "stat-label";
        heading.textContent = label;
        const detail = document.createElement("strong");
        detail.className = "stat-value";
        detail.textContent = value;
        card.append(heading, detail);
        return card;
    }));

    byId("leaderGrid").replaceChildren(...GUILD_CONFIG.leaders.map((leader, index) => {
        const card = document.createElement("article");
        card.className = "leader-card reveal";
        card.innerHTML = `<div class="leader-portrait" aria-hidden="true"><div class="portrait-silhouette">${escapeHtml(leader.initials || "??")}</div><span class="portrait-index">PLAYER / 0${index + 1}</span></div>
            <div class="leader-info"><p class="leader-role">${escapeHtml(leader.role)}</p><h3>${escapeHtml(leader.name)}</h3><p class="leader-ign">${escapeHtml(leader.ign)}</p><p class="leader-bio">${escapeHtml(leader.bio)}</p></div>`;
        return card;
    }));
    byId("rulesGrid").replaceChildren(...GUILD_CONFIG.rules.map((rule, index) => {
        const card = document.createElement("article");
        card.className = "rule-card reveal";
        card.innerHTML = `<span class="rule-index" aria-hidden="true">0${index + 1}</span><div><h3>${escapeHtml(rule.title)}</h3><p>${escapeHtml(rule.detail)}</p></div>`;
        return card;
    }));

    renderSocialLinks(byId("footerSocials"), true);
}

function escapeHtml(value) {
    return String(value ?? "").replace(/[&<>"']/g, (character) => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[character]);
}

function initializeNavigation() {
    const toggle = document.querySelector(".nav-toggle");
    const menu = byId("primary-navigation");
    const closeMenu = () => {
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Open navigation menu");
        menu.classList.remove("is-open");
    };
    toggle.addEventListener("click", () => {
        const isOpen = toggle.getAttribute("aria-expanded") === "true";
        toggle.setAttribute("aria-expanded", String(!isOpen));
        toggle.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
        menu.classList.toggle("is-open", !isOpen);
    });
    menu.addEventListener("click", (event) => {
        if (event.target.closest("a")) closeMenu();
    });
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") closeMenu();
    });
    document.addEventListener("click", (event) => {
        if (!menu.contains(event.target) && !toggle.contains(event.target)) closeMenu();
    });

    if ("IntersectionObserver" in window) {
        const sections = document.querySelectorAll("main section[id]");
        const linkBySection = new Map(
            [...document.querySelectorAll(".nav-link[href^='#']")].map((link) => [link.hash.slice(1), link])
        );
        const sectionObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                document.querySelectorAll(".nav-link[aria-current='location']").forEach((link) => link.removeAttribute("aria-current"));
                linkBySection.get(entry.target.id)?.setAttribute("aria-current", "location");
            });
        }, { rootMargin: "-30% 0px -60% 0px" });
        sections.forEach((section) => sectionObserver.observe(section));
    }
}

function initializeReveals() {
    const elements = document.querySelectorAll(".reveal");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
        elements.forEach((element) => element.classList.add("is-visible"));
        return;
    }
    const observer = new IntersectionObserver((entries, currentObserver) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("is-visible");
            currentObserver.unobserve(entry.target);
        });
    }, { threshold: .12, rootMargin: "0px 0px -35px 0px" });
    elements.forEach((element) => observer.observe(element));
}

function validationMessage(field) {
    if (field.validity.valueMissing) return field.type === "checkbox" ? "Please confirm that you have read the guild rules." : "Please complete this required field.";
    if (field.validity.typeMismatch) return "Please enter a valid value.";
    if (field.validity.patternMismatch) return "Enter a Free Fire UID using 6–20 digits.";
    if (field.validity.rangeUnderflow) return `Enter a value of at least ${field.min}.`;
    if (field.validity.rangeOverflow) return `Enter a value no greater than ${field.max}.`;
    if (field.validity.tooShort) return `Please enter at least ${field.minLength} characters.`;
    return "Please check this field.";
}

function initializeApplicationForm() {
    const form = byId("applicationForm");
    const dialog = byId("reviewDialog");
    const summary = byId("reviewSummary");
    const status = byId("formMessage");
    const dialogStatus = byId("dialogStatus");
    let reviewedValues = null;
    const fields = [...form.querySelectorAll("input, select, textarea")];

    const clearFieldError = (field) => {
        field.removeAttribute("aria-invalid");
        const error = byId(`${field.id}Error`);
        if (error) error.textContent = "";
    };
    const validate = () => {
        let firstInvalid = null;
        fields.forEach((field) => {
            clearFieldError(field);
            if (field.checkValidity()) return;
            firstInvalid ||= field;
            field.setAttribute("aria-invalid", "true");
            const error = byId(`${field.id}Error`);
            if (error) error.textContent = validationMessage(field);
        });
        if (firstInvalid) {
            firstInvalid.focus();
            status.textContent = "Please correct the highlighted fields before reviewing.";
            return false;
        }
        status.textContent = "";
        return true;
    };
    const collectValues = () => {
        const data = new FormData(form);
        return fields.map((field) => ({
            label: form.querySelector(`label[for="${field.id}"]`)?.textContent.replace("*", "").replace("(optional)", "").trim() || "Guild rules agreement",
            value: field.type === "checkbox" ? (field.checked ? "Agreed" : "") : String(data.get(field.name) || "").trim(),
            wide: ["maps", "guildDetails"].includes(field.name)
        })).filter((item) => item.value);
    };
    const openReview = () => {
        reviewedValues = collectValues();
        summary.replaceChildren(...reviewedValues.map((item) => {
            const row = document.createElement("div");
            row.className = `review-item${item.wide ? " review-item-wide" : ""}`;
            const label = document.createElement("span");
            label.textContent = item.label;
            const value = document.createElement("strong");
            value.textContent = item.value;
            row.append(label, value);
            return row;
        }));
        dialogStatus.textContent = "";
        dialog.showModal();
    };

    fields.forEach((field) => field.addEventListener("input", () => {
        if (field.getAttribute("aria-invalid") === "true" && field.checkValidity()) clearFieldError(field);
        status.textContent = "";
    }));
    form.addEventListener("submit", (event) => {
        event.preventDefault();
        if (validate()) openReview();
    });
    document.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
    document.querySelector(".dialog-edit").addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", (event) => {
        if (event.target === dialog) dialog.close();
    });
    byId("whatsappSubmit").addEventListener("click", () => {
        const number = String(GUILD_CONFIG.whatsappNumber || "").replace(/\D/g, "");
        if (!number) {
            dialogStatus.textContent = "WhatsApp is not configured yet. Add the guild admin's number in GUILD_CONFIG to enable this option.";
            return;
        }
        if (number.length < 8 || number.length > 15) {
            dialogStatus.textContent = "The WhatsApp number in GUILD_CONFIG must include the country code and contain 8–15 digits.";
            return;
        }
        if (!reviewedValues) return;
        const message = [
            `Player application — ${GUILD_CONFIG.name}`,
            "",
            ...reviewedValues.map(({ label, value }) => `${label}: ${value}`),
        ].join("\n");
        const whatsappUrl = `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
        window.open(whatsappUrl, "_blank", "noopener,noreferrer");
        dialogStatus.textContent = "WhatsApp opened. Review your message and press Send there to submit your application.";
    });
}

renderGuildDetails();
initializeNavigation();
initializeApplicationForm();
initializeReveals();
