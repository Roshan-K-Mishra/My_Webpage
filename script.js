/* Roshan Kumar Mishra - research portfolio. Plain, minimal script:
   mobile nav, publications list with filter, and a figure lightbox. */
(() => {
  "use strict";

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  /* ---------- nav ---------- */
  const nav = $("#nav");
  const navLinks = $("#nav-links");
  const navToggle = $(".nav-toggle");
  navToggle.addEventListener("click", () => {
    const open = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", String(!open));
    navLinks.classList.toggle("is-open", !open);
  });
  $$("a", navLinks).forEach((a) =>
    a.addEventListener("click", () => {
      navToggle.setAttribute("aria-expanded", "false");
      navLinks.classList.remove("is-open");
    })
  );

  /* ---------- Google Scholar metrics (refreshed weekly by a GitHub Action) ---------- */
  fetch("./data/scholar.json", { cache: "no-cache" })
    .then((r) => (r.ok ? r.json() : Promise.reject()))
    .then((d) => {
      const nums = ["citations", "h_index", "i10_index"];
      if (!nums.every((k) => Number.isInteger(d[k])) || !/^\d{4}-\d{2}-\d{2}$/.test(d.updated)) return;
      nums.forEach((k) => $$(`[data-scholar="${k}"]`).forEach((el) => { el.textContent = d[k]; }));
      const when = new Date(d.updated + "T00:00:00Z");
      $$('[data-scholar="updated"]').forEach((el) => {
        el.textContent = when.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
        el.setAttribute("datetime", d.updated);
      });
    })
    .catch(() => {}); /* keep the static numbers in the HTML */

  /* ---------- publications ---------- */
  const publications = [
    {
      year: "2025",
      title: "Smoke absorption retrieval algorithm using critical reflectance method with geostationary satellite over North America",
      authors: "Mishra R. K., Shi Y., Zhang Z., Martins J. V., Remer L. A., & Levy R. C.",
      venue: "Remote Sensing of Environment, 328, 114837",
      link: "https://doi.org/10.1016/j.rse.2025.114837",
      linkText: "DOI",
      topic: "atmos",
      tags: [["Featured", true], ["First author", false]],
      featured: true,
    },
    {
      year: "2026",
      title: "A principal-component-space optimal-estimation framework for hyperspectral retrieval of cloud and above-cloud smoke properties: theoretical basis and prototype demonstration",
      authors: "Mishra R. K., Zhang Z., Meyer K., Miller D., Sayer A. M., Gao M., & Shi Y.",
      venue: "Manuscript in preparation",
      topic: "atmos",
      tags: [["In preparation", true], ["First author", false]],
      featured: true,
    },
    {
      year: "2025",
      title: "Investigating fast-evolving smoke absorption properties using the critical reflectance method",
      authors: "Shi Y. R. R., Mishra R. K., Zhang Z., Martins J. V., Remer L., & Levy R. C.",
      venue: "105th AMS Annual Meeting, 454082",
      link: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=sHRKTrQAAAAJ&sortby=pubdate&citation_for_view=sHRKTrQAAAAJ:j3f4tGmQtD8C",
      linkText: "Scholar",
      topic: "atmos",
      tags: [["Conference", false]],
    },
    {
      year: "2023",
      title: "Study of aerosol optical properties in Lumbini, Nepal",
      authors: "Sapkota S., Gautam S., Pokhrel S., Gautam A., Basnet K., Mishra R. K., & Regmi J.",
      venue: "BIBECHANA, 20(1), 1–9",
      link: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=sHRKTrQAAAAJ&sortby=pubdate&citation_for_view=sHRKTrQAAAAJ:M3ejUd6NZC8C",
      linkText: "Scholar",
      topic: "atmos",
      tags: [],
    },
    {
      year: "2023",
      title: "Utilizing geostationary observations and critical reflectance method for retrieving aerosol absorption in dynamic smoke plumes",
      authors: "Mishra R. K., Shi Y. R., Zhang Z., & Martins J. V.",
      venue: "AGU Fall Meeting 2023, A53H-2352",
      link: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=sHRKTrQAAAAJ&sortby=pubdate&citation_for_view=sHRKTrQAAAAJ:9ZlFYXVOiuMC",
      linkText: "Scholar",
      topic: "atmos",
      tags: [["Conference", false], ["First author", false]],
    },
    {
      year: "2023",
      title: "Spectral features of Forbush decreases during geomagnetic storms",
      authors: "Baral R., Adhikari B., Calabia A., Shah M., Mishra R. K., Silwal A., Bohara S., Manandhar R., del Peral L., & Frías M. D. R.",
      venue: "Journal of Atmospheric and Solar-Terrestrial Physics, 242, 105981",
      link: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=sHRKTrQAAAAJ&sortby=pubdate&citation_for_view=sHRKTrQAAAAJ:KlAtU1dfN6UC",
      linkText: "Scholar",
      topic: "space",
      tags: [],
    },
    {
      year: "2023",
      title: "Wavelet analysis of magnetic disturbances during the supersubstorm of September 7 and 8, 2017",
      authors: "Pandit D., Chapagain N. P., Adhikari B., & Mishra R. K.",
      venue: "Geomagnetism and Aeronomy, 63(5), 652–670",
      topic: "space",
      tags: [],
    },
    {
      year: "2022",
      title: "Wavelet analysis of Forbush decreases at high-latitude stations during geomagnetic disturbances",
      authors: "Mishra R. K., Silwal A., Baral R., Adhikari B., Braga C. R., Gautam S. P., Das P. K., & Migoya-Orue Y.",
      venue: "Solar Physics, 297(2), 26",
      link: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=sHRKTrQAAAAJ&sortby=pubdate&citation_for_view=sHRKTrQAAAAJ:kNdYIx-mwKoC",
      linkText: "Scholar",
      topic: "space",
      tags: [["First author", false]],
    },
    {
      year: "2022",
      title: "Analysis of Y-component of geomagnetic field and SYM-H index using wavelet multiresolution analysis",
      authors: "Sapkota S., Saurav S. K., Gautam S., Karki M., Adhikari B., Mishra R. K., Klausner V., & Dhungana B. M.",
      venue: "Geomagnetism and Aeronomy, 62(1–2), 125–137",
      link: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=sHRKTrQAAAAJ&sortby=pubdate&citation_for_view=sHRKTrQAAAAJ:Zph67rFs4hoC",
      linkText: "Scholar",
      topic: "space",
      tags: [],
    },
    {
      year: "2021",
      title: "Global positioning system observations of ionospheric total electron content variations during the 15th January 2010 and 21st June 2020 solar eclipse",
      authors: "Silwal A., Gautam S., Poudel P., Karki M., Adhikari B., Chapagain N. P., Mishra R. K., Ghimire B. D., & Migoya-Orue Y.",
      venue: "Radio Science, 56(5), 1–20",
      link: "https://doi.org/10.1029/2020RS007215",
      linkText: "DOI",
      topic: "space",
      tags: [],
    },
    {
      year: "2020",
      title: "Variation on solar wind parameters and total electron content over middle- to low-latitude regions during intense geomagnetic storms",
      authors: "Mishra R. K., Adhikari B., Chapagain N. P., Baral R., Das P. K., Klausner V., & Sharma M.",
      venue: "Radio Science, 55(11), e2020RS007129",
      link: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=sHRKTrQAAAAJ&citation_for_view=sHRKTrQAAAAJ:eQOLeE2rZwMC",
      linkText: "Scholar",
      topic: "space",
      tags: [["First author", false]],
    },
    {
      year: "2020",
      title: "Application of wavelet for seismic wave analysis in Kathmandu Valley after the 2015 Gorkha earthquake, Nepal",
      authors: "Adhikari B., Dahal S., Karki M., Mishra R. K., Dahal R. K., Sasmal S., & Klausner V.",
      venue: "Geoenvironmental Disasters, 7(1), 2",
      link: "https://doi.org/10.1186/s40677-019-0134-8",
      linkText: "DOI",
      topic: "space",
      tags: [],
    },
  ];

  const list = $("#publication-list");
  if (list) {
    const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
    const boldMe = (s) => esc(s).replace(/Mishra R\. K\./g, "<b>Mishra R. K.</b>");

    list.innerHTML = publications
      .map((p) => {
        const tags = (p.tags || [])
          .map(([t, hot]) => `<span class="pub-tag${hot ? " hot" : ""}">${t}</span>`)
          .join("");
        const link = p.link
          ? `<a class="pub-link" href="${p.link}" target="_blank" rel="noreferrer">${p.linkText || "View"} &#8599;</a>`
          : "<span></span>";
        return `
        <article class="pub${p.featured ? " featured" : ""}" data-topic="${p.topic}">
          <span class="pub-year">${p.year}</span>
          <div>
            <h3>${esc(p.title)}</h3>
            <p class="pub-authors">${boldMe(p.authors)}</p>
            <p class="pub-venue">${esc(p.venue)}</p>
            ${tags ? `<div class="pub-tags">${tags}</div>` : ""}
          </div>
          ${link}
        </article>`;
      })
      .join("");

    $$('input[name="pubfilter"]').forEach((r) =>
      r.addEventListener("change", () => {
        const v = $('input[name="pubfilter"]:checked').value;
        $$(".pub", list).forEach((card) => {
          card.hidden = !(v === "all" || card.dataset.topic === v);
        });
      })
    );
  }

  /* ---------- figure lightbox ---------- */
  const dlg = $("#lightbox");
  if (dlg && typeof dlg.showModal === "function") {
    const img = $("#lightbox-img");
    const cap = $("#lightbox-cap");
    const open = (fig) => {
      const src = $("img", fig);
      img.src = src.currentSrc || src.src;
      img.alt = src.alt;
      const fc = $("figcaption", fig);
      cap.textContent = fc ? fc.textContent.replace("Click to enlarge.", "").trim() : "";
      dlg.showModal();
    };
    $$("[data-zoom]").forEach((fig) => {
      fig.tabIndex = 0;
      fig.setAttribute("role", "button");
      fig.setAttribute("aria-label", "Enlarge figure: " + ($("img", fig).alt || ""));
      fig.addEventListener("click", () => open(fig));
      fig.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open(fig);
        }
      });
    });
    dlg.addEventListener("click", (e) => {
      if (e.target === dlg) dlg.close();
    });
  }
})();