/**
 * Harshal Borse - Data Analyst Portfolio
 * Vanilla JavaScript implementation for standalone HTML/CSS/JS deployment
 */

// Central Portfolio & Dashboard Data Store
const DASHBOARD_DATA = {
  timePeriods: ["All Time", "Q1 (Jan - Mar)", "Q2 (Apr - Jun)", "Q3 (Jul - Sep)", "Q4 (Oct - Dec)"],
  categories: ["All Categories", "Electronics", "Home & Kitchen", "Apparel", "Health & Beauty", "Books & Media"],
  regions: ["All Regions", "North", "South", "East", "West"],

  monthlyData: [
    { month: "Jan", revenue: 42500, orders: 380, target: 40000, quarter: "Q1" },
    { month: "Feb", revenue: 39800, orders: 345, target: 40000, quarter: "Q1" },
    { month: "Mar", revenue: 47200, orders: 412, target: 42000, quarter: "Q1" },
    { month: "Apr", revenue: 51300, orders: 460, target: 45000, quarter: "Q2" },
    { month: "May", revenue: 56900, orders: 495, target: 48000, quarter: "Q2" },
    { month: "Jun", revenue: 54100, orders: 470, target: 50000, quarter: "Q2" },
    { month: "Jul", revenue: 62400, orders: 530, target: 55000, quarter: "Q3" },
    { month: "Aug", revenue: 59800, orders: 510, target: 56000, quarter: "Q3" },
    { month: "Sep", revenue: 64100, orders: 560, target: 60000, quarter: "Q3" },
    { month: "Oct", revenue: 68900, orders: 590, target: 65000, quarter: "Q4" },
    { month: "Nov", revenue: 84200, orders: 740, target: 75000, quarter: "Q4" },
    { month: "Dec", revenue: 91500, orders: 810, target: 80000, quarter: "Q4" }
  ],

  categoryData: [
    { category: "Electronics", revenue: 268400, percentage: 37, color: "#10B981" },
    { category: "Home & Kitchen", revenue: 162100, percentage: 22, color: "#06B6D4" },
    { category: "Apparel", revenue: 137800, percentage: 19, color: "#3B82F6" },
    { category: "Health & Beauty", revenue: 96300, percentage: 13, color: "#F59E0B" },
    { category: "Books & Media", revenue: 58100, percentage: 9, color: "#8B5CF6" }
  ],

  regionalData: [
    { region: "North", sales: 225600, share: "31%", growth: "+14.2%" },
    { region: "West", sales: 204300, share: "28%", growth: "+11.8%" },
    { region: "South", sales: 181900, share: "25%", growth: "+9.4%" },
    { region: "East", sales: 110900, share: "16%", growth: "+6.1%" }
  ],

  topProducts: [
    { rank: 1, name: "Noise-Cancelling Wireless Headphones", category: "Electronics", units: 1420, revenue: 85200, rating: 4.8 },
    { rank: 2, name: "Smart Ergonomic Office Chair", category: "Home & Kitchen", units: 530, revenue: 68900, rating: 4.7 },
    { rank: 3, name: "Mechanical Coding Keyboard (RGB)", category: "Electronics", units: 980, revenue: 58800, rating: 4.9 },
    { rank: 4, name: "Performance Running Shoes", category: "Apparel", units: 750, revenue: 45000, rating: 4.6 },
    { rank: 5, name: "Hydrating Skincare Essentials Set", category: "Health & Beauty", units: 1100, revenue: 38500, rating: 4.7 }
  ]
};

// Document Ready Initialization
document.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide Icons
  if (window.lucide) {
    window.lucide.createIcons();
  }

  // 1. Navigation Scroll Effect
  initNavbar();

  // 2. Mobile Menu Toggle
  initMobileMenu();

  // 3. Technical Skills Filtering
  initSkillsFilter();

  // 4. Interactive Retail Sales Dashboard
  initDashboard();

  // 5. Resume Preview Modal
  initResumeModal();

  // 6. Contact Form & Email Clipboard
  initContact();

  // 7. Footer Back to Top
  initFooter();
});

/* ==========================================================================
   1. Navigation
   ========================================================================== */
function initNavbar() {
  const header = document.getElementById('main-header');
  if (!header) return;

  const handleScroll = () => {
    if (window.scrollY > 20) {
      header.classList.add('bg-navy-900/95', 'backdrop-blur-md', 'border-b', 'border-navy-700/60', 'shadow-xl', 'shadow-navy-950/40', 'py-3');
      header.classList.remove('bg-transparent', 'py-5');
    } else {
      header.classList.remove('bg-navy-900/95', 'backdrop-blur-md', 'border-b', 'border-navy-700/60', 'shadow-xl', 'shadow-navy-950/40', 'py-3');
      header.classList.add('bg-transparent', 'py-5');
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();
}

function initMobileMenu() {
  const btn = document.getElementById('mobile-menu-btn');
  const menu = document.getElementById('mobile-menu');
  if (!btn || !menu) return;

  btn.addEventListener('click', () => {
    const isHidden = menu.classList.contains('hidden');
    if (isHidden) {
      menu.classList.remove('hidden');
      btn.setAttribute('aria-expanded', 'true');
    } else {
      menu.classList.add('hidden');
      btn.setAttribute('aria-expanded', 'false');
    }
  });

  // Close menu when a link inside it is clicked
  const mobileLinks = menu.querySelectorAll('a');
  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      menu.classList.add('hidden');
      btn.setAttribute('aria-expanded', 'false');
    });
  });
}

/* ==========================================================================
   2. Technical Skills Filter
   ========================================================================== */
function initSkillsFilter() {
  const filterBtns = document.querySelectorAll('.skill-filter-btn');
  const skillCards = document.querySelectorAll('.skill-card');
  if (!filterBtns.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const selected = btn.getAttribute('data-category');

      // Update button styling
      filterBtns.forEach(b => {
        b.className = 'skill-filter-btn px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all bg-navy-900 text-slate-300 border border-navy-700/80 hover:bg-navy-800 hover:text-white';
      });
      btn.className = 'skill-filter-btn px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all bg-brand-emerald text-navy-950 font-bold shadow-md shadow-brand-emerald/20 scale-105';

      // Show/hide cards
      skillCards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');
        if (selected === 'All' || cardCategory === selected) {
          card.classList.remove('hidden');
          card.classList.add('animate-fadeIn');
        } else {
          card.classList.add('hidden');
          card.classList.remove('animate-fadeIn');
        }
      });
    });
  });
}

/* ==========================================================================
   3. Interactive Retail Sales Analytics Dashboard
   ========================================================================== */
function initDashboard() {
  const periodSelect = document.getElementById('dashboard-period');
  const categorySelect = document.getElementById('dashboard-category');
  const regionSelect = document.getElementById('dashboard-region');
  const resetBtn = document.getElementById('dashboard-reset-btn');

  if (!periodSelect || !categorySelect || !regionSelect) return;

  const updateDashboard = () => {
    const selectedPeriod = periodSelect.value;
    const selectedCategory = categorySelect.value;
    const selectedRegion = regionSelect.value;

    // Filter monthly records
    let filtered = [...DASHBOARD_DATA.monthlyData];

    if (selectedPeriod.startsWith('Q1')) {
      filtered = filtered.filter(d => d.quarter === 'Q1');
    } else if (selectedPeriod.startsWith('Q2')) {
      filtered = filtered.filter(d => d.quarter === 'Q2');
    } else if (selectedPeriod.startsWith('Q3')) {
      filtered = filtered.filter(d => d.quarter === 'Q3');
    } else if (selectedPeriod.startsWith('Q4')) {
      filtered = filtered.filter(d => d.quarter === 'Q4');
    }

    // Category ratio scaling
    if (selectedCategory !== 'All Categories') {
      const catObj = DASHBOARD_DATA.categoryData.find(c => c.category === selectedCategory);
      const ratio = catObj ? catObj.percentage / 100 : 1;
      filtered = filtered.map(d => ({
        ...d,
        revenue: Math.round(d.revenue * ratio),
        orders: Math.round(d.orders * ratio),
        target: Math.round(d.target * ratio)
      }));
    }

    // Region ratio scaling
    if (selectedRegion !== 'All Regions') {
      const regionShares = { North: 0.31, West: 0.28, South: 0.25, East: 0.16 };
      const regRatio = regionShares[selectedRegion] || 1;
      filtered = filtered.map(d => ({
        ...d,
        revenue: Math.round(d.revenue * regRatio),
        orders: Math.round(d.orders * regRatio),
        target: Math.round(d.target * regRatio)
      }));
    }

    // Compute Metrics
    const totalRev = filtered.reduce((acc, curr) => acc + curr.revenue, 0);
    const totalOrders = filtered.reduce((acc, curr) => acc + curr.orders, 0);
    const totalTarget = filtered.reduce((acc, curr) => acc + curr.target, 0);
    const aov = totalOrders > 0 ? Math.round(totalRev / totalOrders) : 0;
    const attainment = totalTarget > 0 ? ((totalRev / totalTarget) * 100).toFixed(1) : '100';

    // Update KPI Text
    const kpiRev = document.getElementById('kpi-revenue');
    const kpiOrders = document.getElementById('kpi-orders');
    const kpiAov = document.getElementById('kpi-aov');
    const kpiAttainment = document.getElementById('kpi-attainment');
    const kpiTargetLabel = document.getElementById('kpi-target-label');
    const kpiAttainmentSub = document.getElementById('kpi-attainment-sub');
    const kpiOrdersSub = document.getElementById('kpi-orders-sub');

    if (kpiRev) kpiRev.textContent = `$${totalRev.toLocaleString()}`;
    if (kpiOrders) kpiOrders.textContent = totalOrders.toLocaleString();
    if (kpiAov) kpiAov.textContent = `$${aov}`;
    if (kpiAttainment) kpiAttainment.textContent = `${attainment}%`;
    if (kpiTargetLabel) kpiTargetLabel.textContent = `Target: $${totalTarget.toLocaleString()}`;
    if (kpiAttainmentSub) kpiAttainmentSub.textContent = `${attainment}% of target reached`;
    if (kpiOrdersSub) kpiOrdersSub.textContent = `Across ${filtered.length} recorded periods`;

    // Re-render Bar Chart
    renderBarChart(filtered);
  };

  const renderBarChart = (data) => {
    const chartContainer = document.getElementById('dashboard-bar-chart');
    const chartPeakCap = document.getElementById('chart-peak-cap');
    if (!chartContainer) return;

    const maxVal = Math.max(...data.map(d => Math.max(d.revenue, d.target)), 1000);
    if (chartPeakCap) chartPeakCap.textContent = `Peak Cap: $${maxVal.toLocaleString()}`;

    chartContainer.innerHTML = '';

    data.forEach((item, idx) => {
      const revHeight = Math.max(Math.round((item.revenue / maxVal) * 100), 4);
      const targetHeight = Math.round((item.target / maxVal) * 100);

      const col = document.createElement('div');
      col.className = 'relative flex-1 h-full flex flex-col justify-end items-center group cursor-pointer';

      col.innerHTML = `
        <!-- Tooltip -->
        <div class="opacity-0 group-hover:opacity-100 transition-opacity absolute -top-16 z-20 bg-navy-950 border border-brand-emerald text-white p-2 rounded-lg shadow-xl text-[11px] font-mono whitespace-nowrap pointer-events-none">
          <div class="font-bold text-brand-emerald">${item.month}: $${item.revenue.toLocaleString()}</div>
          <div class="text-slate-400">Target: $${item.target.toLocaleString()}</div>
          <div class="text-slate-400">Orders: ${item.orders}</div>
        </div>

        <!-- Target Marker Line -->
        <div class="absolute w-full border-t-2 border-dashed border-brand-cyan/70 z-10 pointer-events-none" style="bottom: ${targetHeight}%;"></div>

        <!-- Revenue Bar -->
        <div class="w-full rounded-t-lg bg-gradient-to-t from-emerald-600 to-emerald-400 group-hover:from-emerald-500 group-hover:to-cyan-400 group-hover:shadow-lg group-hover:shadow-emerald-500/30 transition-all duration-300" style="height: ${revHeight}%;"></div>

        <!-- Month Label -->
        <span class="text-[10px] sm:text-xs font-mono text-slate-400 mt-2">${item.month}</span>
      `;

      chartContainer.appendChild(col);
    });
  };

  // Attach change events
  periodSelect.addEventListener('change', updateDashboard);
  categorySelect.addEventListener('change', updateDashboard);
  regionSelect.addEventListener('change', updateDashboard);

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      periodSelect.value = 'All Time';
      categorySelect.value = 'All Categories';
      regionSelect.value = 'All Regions';
      updateDashboard();
    });
  }

  // Initial draw
  updateDashboard();
}

/* ==========================================================================
   4. Resume Preview Modal
   ========================================================================== */
function initResumeModal() {
  const openBtn = document.getElementById('btn-preview-resume');
  const closeBtn = document.getElementById('btn-close-resume-modal');
  const modal = document.getElementById('resume-preview-modal');
  if (!modal) return;

  const openModal = () => {
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    modal.classList.add('hidden');
    document.body.style.overflow = '';
  };

  if (openBtn) openBtn.addEventListener('click', openModal);
  if (closeBtn) closeBtn.addEventListener('click', closeModal);

  // Close on backdrop click
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
      closeModal();
    }
  });
}

/* ==========================================================================
   5. Contact Form & Clipboard
   ========================================================================== */
function initContact() {
  // Copy Email to clipboard
  const copyBtn = document.getElementById('btn-copy-email');
  const copyText = document.getElementById('copy-email-text');
  const emailAddr = 'harshalborse1809@gmail.com';

  if (copyBtn) {
    copyBtn.addEventListener('click', () => {
      navigator.clipboard.writeText(emailAddr).then(() => {
        if (copyText) copyText.textContent = 'Copied!';
        setTimeout(() => {
          if (copyText) copyText.textContent = 'Copy';
        }, 2500);
      }).catch(() => {
        window.prompt('Copy email:', emailAddr);
      });
    });
  }

  // Contact Form Submission
  const contactForm = document.getElementById('contact-form');
  const successMsg = document.getElementById('contact-form-success');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('contact-name').value.trim();
      const email = document.getElementById('contact-email').value.trim();
      const subject = document.getElementById('contact-subject').value.trim();
      const message = document.getElementById('contact-message').value.trim();

      const mailtoUrl = `mailto:${emailAddr}?subject=${encodeURIComponent(
        `${subject} - ${name}`
      )}&body=${encodeURIComponent(
        `Hello Harshal,\n\n${message}\n\nFrom: ${name} (${email})`
      )}`;

      window.location.href = mailtoUrl;

      if (successMsg) {
        successMsg.classList.remove('hidden');
      }
    });
  }
}

/* ==========================================================================
   6. Footer Back To Top
   ========================================================================== */
function initFooter() {
  const topBtn = document.getElementById('btn-back-to-top');
  if (topBtn) {
    topBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
}

