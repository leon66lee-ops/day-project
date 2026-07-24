// Confluence Space Navigation & Search Engine

document.addEventListener("DOMContentLoaded", () => {
  initNavigation();
  initSearch();
  
  // Load default space home
  showSpaceHome();
});

// Navigate between Wiki pages
function initNavigation() {
  const menuLinks = document.querySelectorAll(".sidebar-menu .menu-item");
  menuLinks.forEach(item => {
    item.addEventListener("click", (e) => {
      e.preventDefault();
      
      // Update active state in sidebar
      menuLinks.forEach(l => l.classList.remove("active"));
      item.classList.add("active");
      
      const targetPage = item.getAttribute("data-page");
      
      // Hide search overlay
      document.getElementById("search-results-overlay").style.display = "none";
      document.getElementById("wiki-page-content").style.display = "block";
      
      if (targetPage === "home") {
        showSpaceHome();
      } else {
        showMarketPage(targetPage);
      }
    });
  });
}

// Show the Confluence Space Home Page
function showSpaceHome() {
  const content = document.getElementById("wiki-page-content");
  content.innerHTML = `
    <div class="breadcrumbs">
      <a href="#" onclick="showSpaceHome(); return false;">FCR Space Home</a>
    </div>
    
    <h1 class="page-title">Asia Markets FCR Repository (2025)</h1>
    
    <div class="page-meta">
      <span>Created by: <strong>FCR Global Systems</strong></span>
      <span>Last Updated: <strong>2026-07-23</strong></span>
      <span>Space Key: <strong>FCR-ASIA-25</strong></span>
    </div>
    
    <p class="lead-text">
      Welcome to the <strong>Global Financial Crime Risk (FCR) Space Repository</strong>. This space acts as an intranet knowledge base summarizing the 2025 regulatory updates, typologies, and compliance exposures across key Asian jurisdictions. All summaries are compiled from publicly available datasets (FATF, Basel Institute on Governance, MAS, HKMA, RBI, and local regulatory notifications) and aligned with institutional standards.
    </div>
    
    <div class="confluence-macro info">
      <strong>HSBC Three Lines of Defence Alignment:</strong> Compliance and FCR practitioners utilizing this wiki should reference these market assessments when conducting Customer Risk Rating (CRR) reviews, validating Transaction Monitoring (TM) alerts, or reviewing cross-border correspondent banking corridor risks.
    </div>

    <h2 style="font-size: 1.4rem; margin-top: 2rem; margin-bottom: 1rem; border-bottom: 1px solid var(--border-color); padding-bottom: 0.5rem;">Space Directory</h2>
    
    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 1rem; margin-top: 1rem;">
      <div style="padding: 1.25rem; border: 1px solid var(--border-color); border-radius: 4px; background-color: #fafbfc;">
        <h3 style="font-size: 1.05rem; margin-bottom: 0.5rem;"><a href="#" onclick="triggerSidebarClick('singapore'); return false;" style="color: #0052cc; text-decoration:none;">Singapore (SG)</a></h3>
        <p style="font-size: 0.8rem; color: var(--text-muted);">High compliance rating. Key focus on wealth management gatekeepers and regulatory oversight of digital payments.</p>
      </div>
      <div style="padding: 1.25rem; border: 1px solid var(--border-color); border-radius: 4px; background-color: #fafbfc;">
        <h3 style="font-size: 1.05rem; margin-bottom: 0.5rem;"><a href="#" onclick="triggerSidebarClick('hongkong'); return false;" style="color: #0052cc; text-decoration:none;">Hong Kong (HK)</a></h3>
        <p style="font-size: 0.8rem; color: var(--text-muted);">High compliance rating. Focus on shell company networks, cross-border flows with mainland, and licensed VATP platforms.</p>
      </div>
      <div style="padding: 1.25rem; border: 1px solid var(--border-color); border-radius: 4px; background-color: #fafbfc;">
        <h3 style="font-size: 1.05rem; margin-bottom: 0.5rem;"><a href="#" onclick="triggerSidebarClick('india'); return false;" style="color: #0052cc; text-decoration:none;">India (IN)</a></h3>
        <p style="font-size: 0.8rem; color: var(--text-muted);">Moderate compliance rating. Focus on digital fraud controls, informal hawala settlement, and strict FIU VDA regulations.</p>
      </div>
      <div style="padding: 1.25rem; border: 1px solid var(--border-color); border-radius: 4px; background-color: #fafbfc;">
        <h3 style="font-size: 1.05rem; margin-bottom: 0.5rem;"><a href="#" onclick="triggerSidebarClick('uae'); return false;" style="color: #0052cc; text-decoration:none;">United Arab Emirates (AE)</a></h3>
        <p style="font-size: 0.8rem; color: var(--text-muted);">Improving rating post-grey list. Focused on precious metal trade verification, real estate purchases, and Dubai's VARA framework.</p>
      </div>
      <div style="padding: 1.25rem; border: 1px solid var(--border-color); border-radius: 4px; background-color: #fafbfc;">
        <h3 style="font-size: 1.05rem; margin-bottom: 0.5rem;"><a href="#" onclick="triggerSidebarClick('philippines'); return false;" style="color: #0052cc; text-decoration:none;">Philippines (PH)</a></h3>
        <p style="font-size: 0.8rem; color: var(--text-muted);">FATF Grey Listed. Key gaps remaining in casino junket monitoring, DNFBP sectors, and POGO networks.</p>
      </div>
    </div>
    
    <div class="confluence-macro warning" style="margin-top: 2rem;">
      <strong>Instructional note on Search Queries:</strong> Users can query the database using the search bar above. Try searching critical keywords such as <strong>"DAC"</strong> (Digital Assets/Crypto), <strong>"TBML"</strong> (Trade-based Money Laundering), or <strong>"Sanctions"</strong> to generate a consolidated, cross-market comparative summary immediately.
    </div>
  `;
}

// Show specific market page
function showMarketPage(marketKey) {
  const data = marketsData[marketKey];
  if (!data) return;

  const content = document.getElementById("wiki-page-content");
  
  let sectionsHTML = "";
  Object.keys(data.sections).forEach(secKey => {
    const sec = data.sections[secKey];
    sectionsHTML += `
      <div class="typology-section">
        <h3 class="typology-title">${sec.title}</h3>
        <div class="typology-content">${sec.content}</div>
      </div>
    `;
  });

  content.innerHTML = `
    <div class="breadcrumbs">
      <a href="#" onclick="showSpaceHome(); return false;">FCR Space Home</a> &gt; <span>${data.name} Profile</span>
    </div>
    
    <h1 class="page-title">${data.name} Market Profile (2025)</h1>
    
    <div class="page-meta">
      <span>Market Code: <strong>${data.isoCode}</strong></span>
      <span>FCC Rating: <strong class="fcc-rating-badge">${data.fccRating}</strong></span>
      <span>Scope: <strong>Global FCR Standards</strong></span>
    </div>
    
    <p class="lead-text">
      ${data.overview}
    </p>
    
    <div class="confluence-macro info">
      <strong>Standard Operating Procedure:</strong> Vetting files, onboarding transactions, and credit exposures associated with ${data.name} entities must document compliance with the typologies detailed below.
    </div>

    ${sectionsHTML}
  `;
}

// Trigger sidebar menu clicks programmatically
function triggerSidebarClick(pageKey) {
  const item = document.querySelector(`.sidebar-menu [data-page="${pageKey}"]`);
  if (item) {
    item.click();
  }
}

// --- SEARCH ENGINE INTERACTIVITY ---
function initSearch() {
  const searchInput = document.getElementById("wiki-search-input");
  
  // Trigger search on typing Enter
  searchInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
      performSearch(searchInput.value.trim());
    }
  });
}

function performSearch(query) {
  if (!query) return;

  const pageContent = document.getElementById("wiki-page-content");
  const searchOverlay = document.getElementById("search-results-overlay");
  
  pageContent.style.display = "none";
  searchOverlay.style.display = "block";
  
  // Detect if query matches special topics
  const isDacQuery = containsAny(query.toLowerCase(), ["dac", "crypto", "digital asset", "virtual asset", "token", "bitcoin", "tether", "usdt"]);
  const isTbmlQuery = containsAny(query.toLowerCase(), ["tbml", "trade-based", "trade money", "invoice", "over-invoic", "manifest", "shipping"]);
  const isSanctionsQuery = containsAny(query.toLowerCase(), ["sanction", "export control", "proliferation", "dual-use", "vessel"]);

  let overlayTitle = `Search Results for: <span class="search-query-highlight">"${query}"</span>`;
  let compiledViewHTML = "";
  let resultsListHTML = "";
  let matchCount = 0;

  // 1. DYNAMIC COMPILER: If it matches key topics, generate the Cross-Market Overview Dashboard
  if (isDacQuery) {
    compiledViewHTML = buildCrossMarketOverview("Digital Assets & Cryptocurrencies (DAC) Exposure", "dac", query);
  } else if (isTbmlQuery) {
    compiledViewHTML = buildCrossMarketOverview("Trade-Based Money Laundering (TBML) Risk", "ml", query, "trade");
  } else if (isSanctionsQuery) {
    compiledViewHTML = buildCrossMarketOverview("Sanctions & Proliferation Financing Vulnerabilities", "sanctions", query);
  }

  // 2. STANDARD SEARCH MATCHING (Keyword Scanner)
  const regex = new RegExp(`(${escapeRegExp(query)})`, 'gi');
  
  Object.keys(marketsData).forEach(mKey => {
    const market = marketsData[mKey];
    Object.keys(market.sections).forEach(sKey => {
      const section = market.sections[sKey];
      
      // Search inside title and content
      const titleMatch = section.title.toLowerCase().includes(query.toLowerCase());
      const contentMatch = section.content.toLowerCase().includes(query.toLowerCase());
      
      if (titleMatch || contentMatch) {
        matchCount++;
        
        // Generate highlighted text snippet
        let snippet = section.content;
        if (contentMatch) {
          snippet = highlightText(snippet, query);
        }

        resultsListHTML += `
          <div class="matching-item">
            <div class="matching-item-title">
              <a href="#" onclick="triggerSidebarClick('${mKey}'); return false;">
                ${market.name} &gt; ${section.title} (2025)
              </a>
            </div>
            <div class="matching-item-snippet">${snippet}</div>
          </div>
        `;
      }
    });
  });

  // Display results count
  const countHTML = `<div style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 1.5rem;">
    Found ${matchCount} exact matches inside documentation sections.
  </div>`;

  // Render combined view
  searchOverlay.innerHTML = `
    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem;">
      <div class="breadcrumbs">
        <a href="#" onclick="showSpaceHome(); return false;">FCR Space Home</a> &gt; <span>Search Results</span>
      </div>
      <button onclick="clearSearchOverlay();" style="background:none; border: 1px solid var(--border-color); border-radius:4px; padding: 0.25rem 0.5rem; font-size: 0.75rem; cursor:pointer;">
        ✖ Clear Search
      </button>
    </div>
    
    <h1 class="page-title" style="border-bottom:none; margin-bottom: 1rem;">${overlayTitle}</h1>
    
    ${compiledViewHTML}
    
    <h2 style="font-size: 1.2rem; margin-bottom: 1rem; border-bottom: 1px solid var(--border-color); padding-bottom: 0.5rem;">Documentation Matches</h2>
    ${countHTML}
    <div class="search-matching-list">
      ${resultsListHTML || '<div class="no-results" style="font-size: 0.9rem; color: var(--text-muted); font-style:italic;">No direct matching paragraphs found. Try another query.</div>'}
    </div>
  `;
}

// Generate the beautiful Cross-Market summary card deck
function buildCrossMarketOverview(topicTitle, sectionKey, query, secondaryFilter = null) {
  let cardsHTML = "";
  
  Object.keys(marketsData).forEach(mKey => {
    const market = marketsData[mKey];
    const section = market.sections[sectionKey];
    
    if (section) {
      let cardText = section.content;
      
      // If we are filtering by a secondary word (e.g. searching 'trade' in the ML section)
      if (secondaryFilter && !cardText.toLowerCase().includes(secondaryFilter.toLowerCase())) {
        // Fallback or skip if not relevant
      }

      // Highlight target queries inside cards
      cardText = highlightText(cardText, query);
      if (secondaryFilter) {
        cardText = highlightText(cardText, secondaryFilter);
      }

      cardsHTML += `
        <div class="compiler-card">
          <h4>
            <span>${market.name}</span>
            <span class="fcc-rating-badge" style="font-size:0.6rem; padding: 0 0.25rem;">${market.isoCode}</span>
          </h4>
          <p>${cardText}</p>
        </div>
      `;
    }
  });

  return `
    <div class="cross-market-compiler">
      <div class="compiler-header">
        <div class="compiler-title">
          <span>🛡️ Cross-Market FCR Overview: ${topicTitle}</span>
        </div>
        <span class="compiler-tag">Automated Aggregation</span>
      </div>
      <div class="compiler-grid">
        ${cardsHTML}
      </div>
    </div>
  `;
}

function clearSearchOverlay() {
  document.getElementById("search-results-overlay").style.display = "none";
  document.getElementById("wiki-page-content").style.display = "block";
  document.getElementById("wiki-search-input").value = "";
}

// Helper: Check if string contains any of the array terms
function containsAny(str, terms) {
  return terms.some(term => str.includes(term));
}

// Helper: Escape regex special characters
function escapeRegExp(string) {
  return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// Helper: Wrap matching text inside a highlighting span
function highlightText(text, keyword) {
  if (!keyword) return text;
  const regex = new RegExp(`(${escapeRegExp(keyword)})`, 'gi');
  return text.replace(regex, '<span class="match-highlight">$1</span>');
}
