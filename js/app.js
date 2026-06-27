// js/app.js - Main Application Logic

// ===================================
// GLOBAL STATE
// ===================================
let currentPage = 1;
let itemsPerPage = 9;
let filteredExams = [...EXAMS];
let bookmarkedJobs = JSON.parse(localStorage.getItem('bookmarkedJobs')) || [];

// ===================================
// INITIALIZATION
// ===================================
document.addEventListener('DOMContentLoaded', () => {
  initializeApp();
  setupEventListeners();
  renderJobs();
  updateStats();
  renderCharts();
});

function initializeApp() {
  console.log('🚀 Government Jobs Portal Initialized');
  console.log(`📊 Total Jobs Loaded: ${EXAMS.length}`);
}

// ===================================
// EVENT LISTENERS
// ===================================
function setupEventListeners() {
  // Search functionality
  document.getElementById('heroSearch').addEventListener('input', handleSearch);
  
  // Category filters (quick chips)
  document.querySelectorAll('.filter-chip').forEach(chip => {
    chip.addEventListener('click', handleCategoryFilter);
  });
  
  // Sidebar filters
  document.querySelectorAll('input[type="checkbox"]').forEach(checkbox => {
    checkbox.addEventListener('change', applyFilters);
  });
  
  // Range sliders
  document.getElementById('salaryRange').addEventListener('input', handleSalaryRange);
  document.getElementById('ageRange').addEventListener('input', handleAgeRange);
  
  // Sort dropdown
  document.getElementById('sortBy').addEventListener('change', handleSort);
  
  // View toggle
  document.querySelectorAll('.view-btn').forEach(btn => {
    btn.addEventListener('click', handleViewToggle);
  });
  
  // Reset filters
  document.getElementById('resetFilters').addEventListener('click', resetFilters);
  
  // Pagination
  document.getElementById('prevPage').addEventListener('click', () => changePage(-1));
  document.getElementById('nextPage').addEventListener('click', () => changePage(1));
  
  // Modal close
  document.querySelector('.modal-close').addEventListener('click', closeModal);
  document.querySelector('.modal-overlay').addEventListener('click', closeModal);
  
  // State filter
  const stateFilter = document.getElementById('stateFilter');
  if (stateFilter) {
    stateFilter.addEventListener('change', applyFilters);
  }
}

// ===================================
// SEARCH FUNCTIONALITY
// ===================================
function handleSearch(e) {
  const searchTerm = e.target.value.toLowerCase().trim();
  
  if (searchTerm === '') {
    filteredExams = [...EXAMS];
  } else {
    filteredExams = EXAMS.filter(exam => 
      exam.name.toLowerCase().includes(searchTerm) ||
      exam.auth.toLowerCase().includes(searchTerm) ||
      exam.cat.toLowerCase().includes(searchTerm) ||
      exam.eduDetail.toLowerCase().includes(searchTerm)
    );
  }
  
  currentPage = 1;
  renderJobs();
  updateResultsCount();
}

// ===================================
// CATEGORY FILTER (QUICK CHIPS)
// ===================================
function handleCategoryFilter(e) {
  const chip = e.currentTarget;
  const category = chip.dataset.category;
  
  // Update active state
  document.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
  chip.classList.add('active');
  
  if (category === 'all') {
    filteredExams = [...EXAMS];
  } else {
    filteredExams = EXAMS.filter(exam => exam.cat === category);
  }
  
  currentPage = 1;
  renderJobs();
  updateResultsCount();
}

// ===================================
// SIDEBAR FILTERS
// ===================================
function applyFilters() {
  filteredExams = [...EXAMS];
  
  // Status filter
  const selectedStatuses = Array.from(
    document.querySelectorAll('input[name="status"]:checked')
  ).map(cb => cb.value);
  
  if (selectedStatuses.length > 0) {
    filteredExams = filteredExams.filter(exam => 
      selectedStatuses.includes(exam.status)
    );
  }
  
  // Education filter
  const selectedEducation = Array.from(
    document.querySelectorAll('input[name="education"]:checked')
  ).map(cb => cb.value);
  
  if (selectedEducation.length > 0) {
    filteredExams = filteredExams.filter(exam => 
      selectedEducation.includes(exam.edu)
    );
  }
  
  // Salary filter
  const maxSalary = parseInt(document.getElementById('salaryRange').value);
  filteredExams = filteredExams.filter(exam => exam.salNum <= maxSalary);
  
  // Age filter (basic implementation - can be enhanced)
  const maxAge = parseInt(document.getElementById('ageRange').value);
  // This is simplified - you'd need to parse age string for accurate filtering
  
  // Fee filter
  const selectedFees = Array.from(
    document.querySelectorAll('input[name="fee"]:checked')
  ).map(cb => cb.value);
  
  if (selectedFees.length > 0) {
    filteredExams = filteredExams.filter(exam => {
      if (selectedFees.includes('zero')) {
        return exam.fee === '0/0/0';
      }
      if (selectedFees.includes('low')) {
        const feeValues = exam.fee.split('/').map(f => parseInt(f));
        return Math.max(...feeValues) < 500;
      }
      return true;
    });
  }
  
  // State filter
  const selectedState = document.getElementById('stateFilter').value;
  if (selectedState) {
    filteredExams = filteredExams.filter(exam => 
      exam.state === selectedState
    );
  }
  
  currentPage = 1;
  renderJobs();
  updateResultsCount();
}

// ===================================
// RANGE SLIDER HANDLERS
// ===================================
function handleSalaryRange(e) {
  const value = parseInt(e.target.value);
  document.getElementById('salaryValue').textContent = 
    `₹${(value / 1000).toFixed(0)}k`;
  applyFilters();
}

function handleAgeRange(e) {
  const value = e.target.value;
  document.getElementById('ageValue').textContent = `${value} years`;
  applyFilters();
}

// ===================================
// SORT FUNCTIONALITY
// ===================================
function handleSort(e) {
  const sortBy = e.target.value;
  
  switch (sortBy) {
    case 'salary-high':
      filteredExams.sort((a, b) => b.salNum - a.salNum);
      break;
    case 'salary-low':
      filteredExams.sort((a, b) => a.salNum - b.salNum);
      break;
    case 'vacancies':
      filteredExams.sort((a, b) => b.vacNum - a.vacNum);
      break;
    case 'deadline':
      filteredExams.sort((a, b) => {
        const dateA = new Date(a.deadline);
        const dateB = new Date(b.deadline);
        return dateA - dateB;
      });
      break;
    case 'newest':
      filteredExams.sort((a, b) => b.id - a.id);
      break;
    default:
      // Relevance - keep original order
      filteredExams = [...EXAMS];
  }
  
  renderJobs();
}

// ===================================
// VIEW TOGGLE (GRID/LIST)
// ===================================
function handleViewToggle(e) {
  const view = e.currentTarget.dataset.view;
  
  document.querySelectorAll('.view-btn').forEach(btn => 
    btn.classList.remove('active')
  );
  e.currentTarget.classList.add('active');
  
  const jobsGrid = document.getElementById('jobsGrid');
  
  if (view === 'list') {
    jobsGrid.classList.add('list-view');
  } else {
    jobsGrid.classList.remove('list-view');
  }
}

// ===================================
// RESET FILTERS
// ===================================
function resetFilters() {
  // Uncheck all checkboxes
  document.querySelectorAll('input[type="checkbox"]').forEach(cb => {
    cb.checked = cb.name === 'status' && 
                 (cb.value === 'Active' || cb.value === 'Upcoming');
  });
  
  // Reset range sliders
  document.getElementById('salaryRange').value = 150000;
  document.getElementById('salaryValue').textContent = '₹1,50,000';
  
  document.getElementById('ageRange').value = 35;
  document.getElementById('ageValue').textContent = '35 years';
  
  // Reset state filter
  document.getElementById('stateFilter').value = '';
  
  // Reset category filter
  document.querySelectorAll('.filter-chip').forEach(chip => 
    chip.classList.remove('active')
  );
  document.querySelector('.filter-chip[data-category="all"]').classList.add('active');
  
  // Reset data
  filteredExams = [...EXAMS];
  currentPage = 1;
  
  renderJobs();
  updateResultsCount();
}

// ===================================
// RENDER JOBS
// ===================================
function renderJobs() {
  const jobsGrid = document.getElementById('jobsGrid');
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const jobsToShow = filteredExams.slice(startIndex, endIndex);
  
  if (jobsToShow.length === 0) {
    jobsGrid.innerHTML = `
      <div style="grid-column: 1/-1; text-align: center; padding: 3rem;">
        <i class="fas fa-search" style="font-size: 4rem; color: var(--gray-300); margin-bottom: 1rem;"></i>
        <h3 style="color: var(--gray-600);">No jobs found</h3>
        <p style="color: var(--gray-500);">Try adjusting your filters or search terms.</p>
      </div>
    `;
    return;
  }
  
  jobsGrid.innerHTML = jobsToShow.map(job => createJobCard(job)).join('');
  
  // Add event listeners to job cards
  document.querySelectorAll('.job-card').forEach((card, index) => {
    card.addEventListener('click', (e) => {
      if (!e.target.closest('.job-footer')) {
        showJobDetails(jobsToShow[index]);
      }
    });
  });
  
  // Add event listeners to Apply buttons
  document.querySelectorAll('.btn-apply').forEach((btn, index) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      window.open(jobsToShow[index].web, '_blank');
    });
  });
  
  // Add event listeners to bookmark buttons
  document.querySelectorAll('.btn-bookmark').forEach((btn, index) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleBookmark(jobsToShow[index].id);
    });
  });
  
  updatePagination();
}

// ===================================
// CREATE JOB CARD
// ===================================
function createJobCard(job) {
  const isBookmarked = bookmarkedJobs.includes(job.id);
  const statusClass = job.status.toLowerCase();
  
  return `
    <div class="job-card" data-job-id="${job.id}">
      <div class="job-header">
        <div>
          <h3 class="job-title">${job.name}</h3>
          <div class="job-org">
            <i class="fas fa-building"></i>
            ${job.auth} • ${job.cat}
          </div>
        </div>
        <span class="status-badge ${statusClass}">${job.status}</span>
      </div>
      
      <div class="job-details">
        <div class="detail-row">
          <span class="detail-label">
            <i class="fas fa-graduation-cap"></i> Education:
          </span>
          <span class="detail-value">${job.edu}</span>
        </div>
        
        <div class="detail-row">
          <span class="detail-label">
            <i class="fas fa-rupee-sign"></i> Salary:
          </span>
          <span class="detail-value salary">${job.sal}</span>
        </div>
        
        <div class="detail-row">
          <span class="detail-label">
            <i class="fas fa-users"></i> Age:
          </span>
          <span class="detail-value">${job.age}</span>
        </div>
        
        <div class="detail-row">
          <span class="detail-label">
            <i class="fas fa-calendar-alt"></i> Deadline:
          </span>
          <span class="detail-value deadline">${job.deadline}</span>
        </div>
        
        <div class="detail-row">
          <span class="detail-label">
            <i class="fas fa-briefcase"></i> Vacancies:
          </span>
          <span class="detail-value">${job.vac}</span>
        </div>
        
        <div class="detail-row">
          <span class="detail-label">
            <i class="fas fa-money-bill-wave"></i> Fee:
          </span>
          <span class="detail-value">${job.fee}</span>
        </div>
      </div>
      
      <div class="job-footer">
        <button class="btn-outline btn-bookmark ${isBookmarked ? 'bookmarked' : ''}" 
                title="${isBookmarked ? 'Remove bookmark' : 'Bookmark this job'}">
          <i class="fas fa-bookmark"></i>
          ${isBookmarked ? 'Saved' : 'Save'}
        </button>
        <button class="btn-apply">
          Apply Now <i class="fas fa-external-link-alt"></i>
        </button>
      </div>
    </div>
  `;
}

// ===================================
// BOOKMARK FUNCTIONALITY
// ===================================
function toggleBookmark(jobId) {
  const index = bookmarkedJobs.indexOf(jobId);
  
  if (index > -1) {
    bookmarkedJobs.splice(index, 1);
  } else {
    bookmarkedJobs.push(jobId);
  }
  
  localStorage.setItem('bookmarkedJobs', JSON.stringify(bookmarkedJobs));
  renderJobs(); // Re-render to update bookmark button states
  
  // Show notification
  showNotification(
    index > -1 ? 'Bookmark removed' : 'Job bookmarked!',
    index > -1 ? 'info' : 'success'
  );
}

// ===================================
// SHOW JOB DETAILS MODAL
// ===================================
function showJobDetails(job) {
  const modal = document.getElementById('jobDetailModal');
  const modalBody = document.getElementById('modalBody');
  
  modalBody.innerHTML = `
    <div class="job-detail-header">
      <h2>${job.name}</h2>
      <span class="status-badge ${job.status.toLowerCase()}">${job.status}</span>
    </div>
    
    <div class="job-detail-meta">
      <div class="meta-item">
        <i class="fas fa-building"></i>
        <div>
          <strong>Organization</strong>
          <p>${job.auth}</p>
        </div>
      </div>
      <div class="meta-item">
        <i class="fas fa-tag"></i>
        <div>
          <strong>Category</strong>
          <p>${job.cat}</p>
        </div>
      </div>
      <div class="meta-item">
        <i class="fas fa-calendar-check"></i>
        <div>
          <strong>Exam Date</strong>
          <p>${job.examMonth}</p>
        </div>
      </div>
      <div class="meta-item">
        <i class="fas fa-calendar-times"></i>
        <div>
          <strong>Deadline</strong>
          <p>${job.deadline}</p>
        </div>
      </div>
    </div>
    
    <div class="job-detail-section">
      <h3><i class="fas fa-graduation-cap"></i> Eligibility</h3>
      <div class="info-grid">
        <div class="info-item">
          <strong>Education:</strong>
          <p>${job.eduDetail}</p>
        </div>
        <div class="info-item">
          <strong>Age Limit:</strong>
          <p>${job.age}</p>
        </div>
      </div>
    </div>
    
    <div class="job-detail-section">
      <h3><i class="fas fa-money-bill-wave"></i> Fee & Salary</h3>
      <div class="info-grid">
        <div class="info-item">
          <strong>Application Fee:</strong>
          <p>${job.feeDetail}</p>
        </div>
        <div class="info-item">
          <strong>Salary:</strong>
          <p class="salary-highlight">${job.sal}</p>
        </div>
      </div>
    </div>
    
    <div class="job-detail-section">
      <h3><i class="fas fa-users"></i> Vacancies</h3>
      <p><strong>${job.vac}</strong> positions available</p>
    </div>
    
    <div class="job-detail-section">
      <h3><i class="fas fa-book"></i> Syllabus & Exam Pattern</h3>
      <div class="syllabus-box">
        <p>${job.syllabus}</p>
        <div class="exam-info">
          <div><strong>Mode:</strong> ${job.mode}</div>
          <div><strong>Negative Marking:</strong> ${job.negative}</div>
        </div>
      </div>
    </div>
    
    <div class="job-detail-actions">
      <button class="btn-outline" onclick="window.print()">
        <i class="fas fa-print"></i> Print Details
      </button>
      <button class="btn-outline" onclick="shareJob(${job.id})">
        <i class="fas fa-share-alt"></i> Share
      </button>
      <a href="${job.web}" target="_blank" class="btn-primary" style="text-decoration: none;">
        <i class="fas fa-external-link-alt"></i> Official Website
      </a>
    </div>
  `;
  
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  const modal = document.getElementById('jobDetailModal');
  modal.classList.remove('active');
  document.body.style.overflow = 'auto';
}

// ===================================
// PAGINATION
// ===================================
function updatePagination() {
  const totalPages = Math.ceil(filteredExams.length / itemsPerPage);
  const pageNumbers = document.getElementById('pageNumbers');
  
  // Update prev/next buttons
  document.getElementById('prevPage').disabled = currentPage === 1;
  document.getElementById('nextPage').disabled = currentPage === totalPages;
  
  // Generate page numbers
  let pagesHTML = '';
  const maxVisiblePages = 5;
  let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
  let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);
  
  if (endPage - startPage < maxVisiblePages - 1) {
    startPage = Math.max(1, endPage - maxVisiblePages + 1);
  }
  
  for (let i = startPage; i <= endPage; i++) {
    pagesHTML += `
      <div class="page-number ${i === currentPage ? 'active' : ''}" 
           onclick="goToPage(${i})">
        ${i}
      </div>
    `;
  }
  
  pageNumbers.innerHTML = pagesHTML;
}

function changePage(direction) {
  const totalPages = Math.ceil(filteredExams.length / itemsPerPage);
  const newPage = currentPage + direction;
  
  if (newPage >= 1 && newPage <= totalPages) {
    currentPage = newPage;
    renderJobs();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

function goToPage(page) {
  currentPage = page;
  renderJobs();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ===================================
// UPDATE STATS
// ===================================
function updateStats() {
  const totalJobs = EXAMS.length;
  const activeJobs = EXAMS.filter(e => e.status === 'Active').length;
  const avgSalary = Math.round(
    EXAMS.reduce((sum, e) => sum + e.salNum, 0) / totalJobs / 1000
  );
  
  // Calculate closing soon (within 30 days)
  const today = new Date();
  const closingSoon = EXAMS.filter(e => {
    const deadlineDate = new Date(e.deadline);
    const diffTime = deadlineDate - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 && diffDays <= 30;
  }).length;
  
  // Animate counters
  animateCounter('totalJobs', totalJobs);
  animateCounter('activeJobs', activeJobs);
  animateCounter('closingSoon', closingSoon);
  
  document.getElementById('avgSalary').textContent = `${avgSalary}K`;
}

function animateCounter(id, target) {
  const element = document.getElementById(id);
  let current = 0;
  const increment = Math.ceil(target / 50);
  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    element.textContent = current;
  }, 20);
}

function updateResultsCount() {
  document.getElementById('resultsCount').textContent = filteredExams.length;
}

// ===================================
// RENDER CHARTS
// ===================================
function renderCharts() {
  renderCategoryChart();
  renderSalaryChart();
  renderEducationChart();
  renderTimelineChart();
}

function renderCategoryChart() {
  const ctx = document.getElementById('categoryChart').getContext('2d');
  
  // Count jobs by category
  const categoryCounts = {};
  EXAMS.forEach(exam => {
    categoryCounts[exam.cat] = (categoryCounts[exam.cat] || 0) + 1;
  });
  
  new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: Object.keys(categoryCounts),
      datasets: [{
        data: Object.values(categoryCounts),
        backgroundColor: [
          '#4F46E5', '#10B981', '#F59E0B', '#EF4444',
          '#8B5CF6', '#EC4899', '#14B8A6', '#F97316',
          '#06B6D4', '#84CC16', '#6366F1', '#A855F7'
        ]
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      plugins: {
        legend: {
          position: 'bottom'
        }
      }
    }
  });
}

function renderSalaryChart() {
  const ctx = document.getElementById('salaryChart').getContext('2d');
  
  // Define salary ranges
  const ranges = ['<20k', '20-30k', '30-50k', '50-80k', '80k-1L', '>1L'];
  const counts = [0, 0, 0, 0, 0, 0];
  
  EXAMS.forEach(exam => {
    const sal = exam.salNum;
    if (sal < 20000) counts[0]++;
    else if (sal < 30000) counts[1]++;
    else if (sal < 50000) counts[2]++;
    else if (sal < 80000) counts[3]++;
    else if (sal < 100000) counts[4]++;
    else counts[5]++;
  });
  
  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ranges,
      datasets: [{
        label: 'Number of Jobs',
        data: counts,
        backgroundColor: 'rgba(79, 70, 229, 0.7)',
        borderColor: 'rgba(79, 70, 229, 1)',
        borderWidth: 1
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      scales: {
        y: {
          beginAtZero: true
        }
      },
      plugins: {
        legend: {
          display: false
        }
      }
    }
  });
}

function renderEducationChart() {
  const ctx = document.getElementById('educationChart').getContext('2d');
  
  const eduCounts = {};
  EXAMS.forEach(exam => {
    eduCounts[exam.edu] = (eduCounts[exam.edu] || 0) + 1;
  });
  
  new Chart(ctx, {
    type: 'pie',
    data: {
      labels: Object.keys(eduCounts),
      datasets: [{
        data: Object.values(eduCounts),
        backgroundColor: [
          '#10B981', '#F59E0B', '#4F46E5', '#EF4444',
          '#8B5CF6', '#EC4899', '#14B8A6'
        ]
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      plugins: {
        legend: {
          position: 'bottom'
        }
      }
    }
  });
}

function renderTimelineChart() {
  const timelineDiv = document.getElementById('timelineChart');
  
  // Get exams with valid exam months
  const upcomingExams = EXAMS
    .filter(e => e.status === 'Active' || e.status === 'Upcoming')
    .slice(0, 10);
  
  let timelineHTML = '<div class="timeline-list">';
  
  upcomingExams.forEach(exam => {
    timelineHTML += `
      <div class="timeline-item">
        <div class="timeline-date">${exam.examMonth}</div>
        <div class="timeline-content">
          <strong>${exam.name}</strong>
          <span>${exam.auth}</span>
        </div>
      </div>
    `;
  });
  
  timelineHTML += '</div>';
  timelineDiv.innerHTML = timelineHTML;
}

// ===================================
// UTILITY FUNCTIONS
// ===================================
function showNotification(message, type = 'info') {
  // Create notification element
  const notification = document.createElement('div');
  notification.className = `notification notification-${type}`;
  notification.innerHTML = `
    <i class="fas fa-${type === 'success' ? 'check-circle' : 'info-circle'}"></i>
    <span>${message}</span>
  `;
  
  document.body.appendChild(notification);
  
  // Animate in
  setTimeout(() => notification.classList.add('show'), 100);
  
  // Remove after 3 seconds
  setTimeout(() => {
    notification.classList.remove('show');
    setTimeout(() => notification.remove(), 300);
  }, 3000);
}

function shareJob(jobId) {
  const job = EXAMS.find(e => e.id === jobId);
  
  if (navigator.share) {
    navigator.share({
      title: job.name,
      text: `Check out this government job: ${job.name} by ${job.auth}`,
      url: job.web
    });
  } else {
    // Fallback: copy to clipboard
    navigator.clipboard.writeText(job.web);
    showNotification('Link copied to clipboard!', 'success');
  }
}

// ===================================
// ADDITIONAL CSS FOR MODAL & NOTIFICATIONS
// ===================================
const additionalStyles = `
<style>
/* Modal Content Styles */
.job-detail-header {
  display: flex;
  justify-content: space-between;
  align-items: start;
  margin-bottom: 2rem;
  padding-bottom: 1rem;
  border-bottom: 2px solid var(--gray-200);
}

.job-detail-meta {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
  padding: 1.5rem;
  background: var(--gray-50);
  border-radius: var(--radius-lg);
}

.meta-item {
  display: flex;
  gap: 1rem;
  align-items: start;
}

.meta-item i {
  font-size: 1.5rem;
  color: var(--primary);
  margin-top: 0.25rem;
}

.job-detail-section {
  margin-bottom: 2rem;
}

.job-detail-section h3 {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 1.25rem;
  margin-bottom: 1rem;
  color: var(--gray-900);
}

.info-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1rem;
}

.info-item {
  padding: 1rem;
  background: var(--gray-50);
  border-radius: var(--radius-md);
}

.salary-highlight {
  color: var(--secondary);
  font-size: 1.25rem;
  font-weight: 700;
}

.syllabus-box {
  padding: 1.5rem;
  background: var(--gray-50);
  border-left: 4px solid var(--primary);
  border-radius: var(--radius-md);
}

.exam-info {
  display: flex;
  gap: 2rem;
  margin-top: 1rem;
  padding-top: 1rem;
  border-top: 1px solid var(--gray-200);
}

.job-detail-actions {
  display: flex;
  gap: 1rem;
  margin-top: 2rem;
  padding-top: 2rem;
  border-top: 2px solid var(--gray-200);
}

/* Timeline Styles */
.timeline-list {
  max-height: 400px;
  overflow-y: auto;
}

.timeline-item {
  display: flex;
  gap: 1rem;
  padding: 1rem;
  border-left: 3px solid var(--primary);
  margin-bottom: 1rem;
  margin-left: 1rem;
  position: relative;
}

.timeline-item::before {
  content: '';
  position: absolute;
  left: -7px;
  top: 1rem;
  width: 11px;
  height: 11px;
  border-radius: 50%;
  background: var(--primary);
}

.timeline-date {
  min-width: 150px;
  font-weight: 600;
  color: var(--primary);
}

.timeline-content {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.timeline-content span {
  font-size: 0.875rem;
  color: var(--gray-600);
}

/* Notification Styles */
.notification {
  position: fixed;
  bottom: 2rem;
  right: 2rem;
  background: #fff;
  padding: 1rem 1.5rem;
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-xl);
  display: flex;
  align-items: center;
  gap: 1rem;
  transform: translateX(400px);
  transition: transform 0.3s ease;
  z-index: 10000;
}

.notification.show {
  transform: translateX(0);
}

.notification-success {
  border-left: 4px solid var(--secondary);
}

.notification-info {
  border-left: 4px solid var(--info);
}

.notification i {
  font-size: 1.5rem;
}

.notification-success i {
  color: var(--secondary);
}

.notification-info i {
  color: var(--info);
}

/* Bookmarked button state */
.btn-bookmark.bookmarked {
  background: var(--primary);
  color: #fff;
  border-color: var(--primary);
}

/* List View for Jobs */
.jobs-grid.list-view {
  grid-template-columns: 1fr;
}

.jobs-grid.list-view .job-card {
  display: flex;
  gap: 2rem;
}

.jobs-grid.list-view .job-details {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}

.jobs-grid.list-view .detail-row {
  min-width: 200px;
}
</style>
`;

// Inject additional styles
document.head.insertAdjacentHTML('beforeend', additionalStyles);

console.log('✅ Application fully loaded and ready!');