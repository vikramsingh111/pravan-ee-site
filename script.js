document.addEventListener("DOMContentLoaded", () => {
  // 0. Top Scroll Progress Bar
  const progressBar = document.createElement("div");
  progressBar.className = "scroll-progress";
  progressBar.setAttribute("aria-hidden", "true");
  document.body.appendChild(progressBar);

  const updateScrollProgress = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
    progressBar.style.width = `${pct}%`;
  };
  window.addEventListener("scroll", updateScrollProgress, { passive: true });
  updateScrollProgress();

  // 1. Reveal Animations on Scroll
  const revealElements = document.querySelectorAll(".reveal");
  if (revealElements.length) {
    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("in-view");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
      );
      revealElements.forEach((el) => observer.observe(el));
    } else {
      revealElements.forEach((el) => el.classList.add("in-view"));
    }
  }

  // 2. Responsive Mobile Navigation
  const nav = document.querySelector(".navigation");
  const menu = document.querySelector(".menu");
  if (nav && menu) {
    let toggleBtn = nav.querySelector(".mobile-nav-toggle");
    if (!toggleBtn) {
      toggleBtn = document.createElement("button");
      toggleBtn.className = "mobile-nav-toggle";
      toggleBtn.setAttribute("aria-label", "Toggle navigation menu");
      toggleBtn.setAttribute("aria-expanded", "false");
      toggleBtn.innerHTML = '<span class="bar"></span><span class="bar"></span><span class="bar"></span>';
      nav.insertBefore(toggleBtn, menu);
    }

    toggleBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const isOpen = menu.classList.toggle("is-open");
      toggleBtn.classList.toggle("is-active", isOpen);
      toggleBtn.setAttribute("aria-expanded", String(isOpen));
    });

    document.addEventListener("click", (e) => {
      if (!nav.contains(e.target)) {
        menu.classList.remove("is-open");
        toggleBtn.classList.remove("is-active");
        toggleBtn.setAttribute("aria-expanded", "false");
      }
    });

    const dropdowns = nav.querySelectorAll(".dropdown");
    dropdowns.forEach((dd) => {
      const ddLink = dd.querySelector(":scope > a");
      if (ddLink) {
        ddLink.addEventListener("click", (e) => {
          if (window.innerWidth <= 768) {
            e.preventDefault();
            e.stopPropagation();
            dd.classList.toggle("open");
          } else if (ddLink.getAttribute("href") === "#") {
            e.preventDefault();
          }
        });
      }
    });

    menu.querySelectorAll("a").forEach((link) => {
      if (!link.parentElement.classList.contains("dropdown")) {
        link.addEventListener("click", () => {
          if (window.innerWidth <= 768) {
            menu.classList.remove("is-open");
            toggleBtn.classList.remove("is-active");
            toggleBtn.setAttribute("aria-expanded", "false");
          }
        });
      }
    });
  }

  // 3. Product Category Quick-Jump Chips (Products Page)
  const categoryChips = document.querySelectorAll(".cat-chip");
  if (categoryChips.length) {
    const sections = Array.from(categoryChips)
      .map((chip) => {
        const id = chip.getAttribute("href")?.replace("#", "");
        return id ? document.getElementById(id) : null;
      })
      .filter(Boolean);

    window.addEventListener(
      "scroll",
      () => {
        const scrollPos = window.scrollY + 140;
        let currentSectionId = "";

        sections.forEach((sec) => {
          if (sec.style.display !== "none" && sec.offsetTop <= scrollPos) {
            currentSectionId = sec.id;
          }
        });

        if (currentSectionId) {
          categoryChips.forEach((chip) => {
            const isMatch = chip.getAttribute("href") === "#" + currentSectionId;
            chip.classList.toggle("active", isMatch);
            if (isMatch && window.innerWidth <= 768) {
              chip.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
            }
          });
        }
      },
      { passive: true }
    );
  }

  // 4. Products Live Search & Filter (Products Page)
  const productSearch = document.getElementById("productSearchInput");
  if (productSearch) {
    const clearBtn = document.getElementById("productSearchClear");
    const countEl = document.getElementById("productMatchCount");
    const emptyEl = document.getElementById("productEmptyState");
    const resetEmptyBtn = document.getElementById("productResetBtn");
    const productSections = Array.from(document.querySelectorAll("main > section.section"));
    const allCards = Array.from(document.querySelectorAll(".product-card"));

    const filterProducts = () => {
      const query = productSearch.value.trim().toLowerCase();
      let visibleCount = 0;

      if (clearBtn) {
        clearBtn.hidden = query.length === 0;
      }

      productSections.forEach((sec) => {
        const cards = Array.from(sec.querySelectorAll(".product-card"));
        let sectionVisible = 0;
        const secHeading = (sec.querySelector("h2")?.textContent || "").toLowerCase();

        cards.forEach((card) => {
          const text = card.textContent.toLowerCase();
          const match = !query || text.includes(query) || secHeading.includes(query);
          card.style.display = match ? "" : "none";
          if (match) {
            sectionVisible++;
            visibleCount++;
          }
        });

        sec.style.display = sectionVisible > 0 ? "" : "none";
      });

      if (countEl) {
        countEl.textContent = query
          ? `Showing ${visibleCount} of ${allCards.length} product lines`
          : `${allCards.length} approved product lines`;
      }

      if (emptyEl) {
        emptyEl.hidden = visibleCount > 0;
      }
    };

    productSearch.addEventListener("input", filterProducts);
    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        productSearch.value = "";
        filterProducts();
        productSearch.focus();
      });
    }
    if (resetEmptyBtn) {
      resetEmptyBtn.addEventListener("click", () => {
        productSearch.value = "";
        filterProducts();
        productSearch.focus();
      });
    }
    filterProducts();
  }

  // 5. Interactive Sectors Selector (Home Page)
  const sectorButtons = document.querySelectorAll(".sector-pill[data-sector]");
  const sectorDetail = document.getElementById("sectorDetailPanel");
  if (sectorButtons.length && sectorDetail) {
    const sectorData = {
      railways: {
        title: "Indian Railways — Station, Yard & Service Infrastructure",
        summary: "Reliable 11kV/LT power distribution, station building & yard lighting, earthing & lightning protection networks, rooftop solar installations, and pre-commissioning testing aligned with railway electrical safety norms.",
        tags: ["11kV / LT Distribution", "Yard & Station Lighting", "Earthing & LA", "Testing & QA"],
        link: "services/ht-lt.html"
      },
      uppcl: {
        title: "UPPCL & State Power Utilities — Substation & Feeder Works",
        summary: "Support for 11kV/33kV distribution works, transformer & feeder bay installations, AB/UG cable laying, metering/protection panels, and statutory electrical safety audits.",
        tags: ["11kV / 33kV Works", "Transformer & Bay", "Cable Network", "Safety & Liaison"],
        link: "services/testing.html"
      },
      residential: {
        title: "Residential Communities & Housing Societies",
        summary: "Safe LT distribution, meter boards, common-area backup integration, earthing upgrades, and rooftop solar plants with net-metering support.",
        tags: ["LT Distribution", "Rooftop Solar", "Earthing & LA", "Safety Audits"],
        link: "services/solar.html"
      },
      commercial: {
        title: "Commercial Buildings & Office Complexes",
        summary: "Reliable power distribution panels, APFC power-factor correction, load balancing, periodic thermography/safety audits, and energy optimization.",
        tags: ["HT/LT Panels", "APFC & Load Plan", "Safety Compliance", "Consultancy"],
        link: "services/ht-lt.html"
      },
      industrial: {
        title: "Industrial Units & Manufacturing Plants",
        summary: "Substation and transformer coordination, MCC/PCC panel setup, heavy machine power & control wiring, pre-commissioning tests, and fault diagnostics.",
        tags: ["HT Substation", "MCC/PCC Wiring", "Testing & QA", "Harmonic & Audit"],
        link: "services/industrial-wiring.html"
      },
      warehouses: {
        title: "Warehouses & Logistics Hubs",
        summary: "High-bay lighting distribution, dock power circuits, large-span rooftop solar arrays, lightning protection, and fire-safe cable routing.",
        tags: ["Industrial Wiring", "Large Rooftop Solar", "Lightning Protection", "Earthing"],
        link: "services/solar.html"
      },
      institutions: {
        title: "Educational & Healthcare Institutions",
        summary: "Uninterrupted campus power architecture, DG/UPS synchronization, periodic safety compliance audits, and solar power cost reduction.",
        tags: ["Consultancy", "Safety & Audit", "Testing", "Campus Solar"],
        link: "services/safety.html"
      },
      sme: {
        title: "SME Facilities & Workshops",
        summary: "Practical load expansion planning, machine wiring, protection switchgear upgrades, and turnkey solar systems tailored to operating budgets.",
        tags: ["Load Expansion", "Switchgear", "Industrial Wiring", "Solar Savings"],
        link: "services/consultancy.html"
      }
    };

    const titleEl = sectorDetail.querySelector("[data-sector-title]");
    const summaryEl = sectorDetail.querySelector("[data-sector-summary]");
    const tagsEl = sectorDetail.querySelector("[data-sector-tags]");
    const linkEl = sectorDetail.querySelector("[data-sector-link]");

    const activateSector = (key) => {
      const info = sectorData[key];
      if (!info) return;

      sectorButtons.forEach((btn) => {
        const isActive = btn.dataset.sector === key;
        btn.classList.toggle("active", isActive);
        btn.setAttribute("aria-selected", String(isActive));
      });

      sectorDetail.classList.remove("is-updating");
      void sectorDetail.offsetWidth;
      sectorDetail.classList.add("is-updating");

      if (titleEl) titleEl.textContent = info.title;
      if (summaryEl) summaryEl.textContent = info.summary;
      if (tagsEl) {
        tagsEl.innerHTML = info.tags.map((t) => `<span class="sector-tag">${t}</span>`).join("");
      }
      if (linkEl) linkEl.setAttribute("href", info.link);
    };

    sectorButtons.forEach((btn) => {
      btn.addEventListener("click", () => activateSector(btn.dataset.sector));
    });
  }

  // 6. Interactive Execution Timeline Steps
  const timelineSteps = document.querySelectorAll(".timeline-interactive > li");
  if (timelineSteps.length) {
    timelineSteps.forEach((step) => {
      step.setAttribute("tabindex", "0");
      const setActive = () => {
        timelineSteps.forEach((s) => s.classList.remove("is-active"));
        step.classList.add("is-active");
      };
      step.addEventListener("click", setActive);
      step.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          setActive();
        }
      });
    });
  }

  // 7. Interactive FAQ Accordion (Contact Page)
  const faqItems = document.querySelectorAll(".faq-item.accordion");
  if (faqItems.length) {
    faqItems.forEach((item, idx) => {
      const trigger = item.querySelector(".faq-trigger");
      if (!trigger) return;
      if (idx === 0) {
        item.classList.add("is-open");
        trigger.setAttribute("aria-expanded", "true");
      }
      trigger.addEventListener("click", () => {
        const willOpen = !item.classList.contains("is-open");
        faqItems.forEach((other) => {
          other.classList.remove("is-open");
          const t = other.querySelector(".faq-trigger");
          if (t) t.setAttribute("aria-expanded", "false");
        });
        if (willOpen) {
          item.classList.add("is-open");
          trigger.setAttribute("aria-expanded", "true");
        }
      });
    });
  }

  // 8. Interactive Project Inquiry Form (Contact Page)
  const inquiryForm = document.getElementById("projectInquiryForm");
  if (inquiryForm) {
    const statusBox = document.getElementById("inquiryFormStatus");
    const copyBtn = document.getElementById("copyInquiryBtn");

    const buildSummary = () => {
      const name = document.getElementById("inqName")?.value.trim() || "";
      const phone = document.getElementById("inqPhone")?.value.trim() || "";
      const email = document.getElementById("inqEmail")?.value.trim() || "";
      const service = document.getElementById("inqService")?.value || "";
      const facility = document.getElementById("inqFacility")?.value || "";
      const location = document.getElementById("inqLocation")?.value.trim() || "";
      const load = document.getElementById("inqLoad")?.value.trim() || "";
      const notes = document.getElementById("inqNotes")?.value.trim() || "";

      return {
        name,
        phone,
        email,
        service,
        facility,
        location,
        load,
        notes,
        text: [
          `Project Inquiry — Pravan Group`,
          `Name: ${name}`,
          `Phone: ${phone}`,
          email ? `Email: ${email}` : null,
          `Service Required: ${service}`,
          `Facility Type: ${facility}`,
          location ? `Site Location: ${location}` : null,
          load ? `Estimated Load / Capacity: ${load}` : null,
          notes ? `Details: ${notes}` : null
        ]
          .filter(Boolean)
          .join("\n")
      };
    };

    const showStatus = (msg, type = "success") => {
      if (!statusBox) return;
      statusBox.textContent = msg;
      statusBox.className = `form-status ${type}`;
      statusBox.hidden = false;
    };

    inquiryForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!inquiryForm.checkValidity()) {
        inquiryForm.reportValidity();
        return;
      }
      const data = buildSummary();
      const subject = encodeURIComponent(`Project Inquiry: ${data.service} (${data.facility}) - ${data.name}`);
      const body = encodeURIComponent(data.text);
      showStatus("Opening your email client with the formatted project brief...", "success");
      window.location.href = `mailto:info@pravangroup.com?subject=${subject}&body=${body}`;
    });

    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        if (!inquiryForm.checkValidity()) {
          inquiryForm.reportValidity();
          return;
        }
        const data = buildSummary();
        try {
          await navigator.clipboard.writeText(data.text);
          showStatus("Project brief copied to clipboard! You can paste it into WhatsApp or Email.", "success");
        } catch {
          showStatus("Please use 'Send via Email' or call +91-7985618808 directly.", "info");
        }
      });
    }
  }

  // 9. Subtle Interactive Spotlight Hover on Cards (Desktop Pointer)
  if (window.matchMedia && window.matchMedia("(pointer: fine)").matches) {
    document.querySelectorAll(".card.services, .product-card").forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        card.style.setProperty("--mx", `${x}%`);
        card.style.setProperty("--my", `${y}%`);
      });
    });
  }

  // 10. Floating Back to Top Button
  let backToTop = document.querySelector(".back-to-top");
  if (!backToTop) {
    backToTop = document.createElement("button");
    backToTop.className = "back-to-top";
    backToTop.setAttribute("aria-label", "Back to top");
    backToTop.innerHTML = "↑";
    document.body.appendChild(backToTop);
  }

  window.addEventListener(
    "scroll",
    () => {
      if (window.scrollY > 350) {
        backToTop.classList.add("visible");
      } else {
        backToTop.classList.remove("visible");
      }
    },
    { passive: true }
  );

  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});
