'use strict';

/* ==============================
   ADMIN CREDENTIALS (stored in localStorage)
   ============================== */
var DEFAULT_USER = 'admin';
var DEFAULT_PASS = 'bbc2025';

function getCredentials() {
  try {
    var stored = JSON.parse(localStorage.getItem('bbc_admin_creds') || 'null');
    return stored || { username: DEFAULT_USER, password: DEFAULT_PASS };
  } catch(e) {
    return { username: DEFAULT_USER, password: DEFAULT_PASS };
  }
}

function setCredentials(username, password) {
  var creds = getCredentials();
  if (username) creds.username = username;
  if (password) creds.password = password;
  localStorage.setItem('bbc_admin_creds', JSON.stringify(creds));
}

function getGoogleScriptUrl() {
  return localStorage.getItem('bbc_google_script_url') || '';
}

function setGoogleScriptUrl(url) {
  localStorage.setItem('bbc_google_script_url', url);
}

/* ==============================
   SESSION MANAGEMENT
   ============================== */
function isLoggedIn() {
  return sessionStorage.getItem('bbc_admin_session') === 'true';
}

function login() {
  sessionStorage.setItem('bbc_admin_session', 'true');
}

function logout() {
  sessionStorage.removeItem('bbc_admin_session');
  document.getElementById('dashboard').style.display = 'none';
  document.getElementById('login-screen').style.display = 'flex';
}

/* ==============================
   LOGIN FORM
   ============================== */
var loginScreen = document.getElementById('login-screen');
var dashboard = document.getElementById('dashboard');
var loginForm = document.getElementById('login-form');
var loginError = document.getElementById('login-error');

if (isLoggedIn()) {
  loginScreen.style.display = 'none';
  dashboard.style.display = 'flex';
  initDashboard();
} else {
  loginScreen.style.display = 'flex';
  dashboard.style.display = 'none';
}

loginForm.addEventListener('submit', function(e) {
  e.preventDefault();
  var user = document.getElementById('login-user').value.trim();
  var pass = document.getElementById('login-pass').value;
  var creds = getCredentials();

  if (user === creds.username && pass === creds.password) {
    login();
    loginScreen.style.display = 'none';
    dashboard.style.display = 'flex';
    loginError.classList.remove('show');
    initDashboard();
  } else {
    loginError.textContent = 'Invalid username or password';
    loginError.classList.add('show');
    document.getElementById('login-pass').value = '';
  }
});

/* ==============================
   SIDEBAR NAVIGATION
   ============================== */
var sidebarLinks = document.querySelectorAll('.sidebar-link[data-page]');
var pages = document.querySelectorAll('.page');
var pageTitle = document.getElementById('page-title');
var menuToggle = document.getElementById('menu-toggle');
var sidebar = document.getElementById('sidebar');

sidebarLinks.forEach(function(link) {
  link.addEventListener('click', function() {
    var page = link.getAttribute('data-page');
    sidebarLinks.forEach(function(l) { l.classList.remove('active'); });
    link.classList.add('active');
    pages.forEach(function(p) { p.classList.remove('active'); });
    var targetPage = document.getElementById('page-' + page);
    if (targetPage) targetPage.classList.add('active');
    pageTitle.textContent = page.charAt(0).toUpperCase() + page.slice(1);
    sidebar.classList.remove('open');
    if (page === 'students') renderStudents();
    if (page === 'courses') renderCourseStats();
    if (page === 'settings') loadSettings();
  });
});

menuToggle.addEventListener('click', function() {
  sidebar.classList.toggle('open');
});

document.getElementById('logout-btn').addEventListener('click', logout);

/* ==============================
   GET STUDENT DATA
   ============================== */
function getStoredRegistrations() {
  try {
    return JSON.parse(localStorage.getItem('bbc_registrations') || '[]');
  } catch(e) { return []; }
}

var allStudents = [];

function fetchStudents() {
  var url = getGoogleScriptUrl();
  if (url) {
    return fetch(url + '?action=read')
      .then(function(r) { return r.json(); })
      .then(function(data) {
        allStudents = data;
        return data;
      })
      .catch(function() {
        allStudents = getStoredRegistrations();
        return allStudents;
      });
  } else {
    allStudents = getStoredRegistrations();
    return Promise.resolve(allStudents);
  }
}

/* ==============================
   INIT DASHBOARD
   ============================== */
function initDashboard() {
  fetchStudents().then(function() {
    updateOverview();
  });
}

/* ==============================
   OVERVIEW PAGE
   ============================== */
function updateOverview() {
  document.getElementById('stat-total-students').textContent = allStudents.length;
  var thisWeek = allStudents.filter(function(s) {
    var d = new Date(s.timestamp);
    var now = new Date();
    return (now - d) < 7 * 24 * 60 * 60 * 1000;
  });
  document.getElementById('stat-new-reg').textContent = thisWeek.length;

  var activityDiv = document.getElementById('recent-activity');
  var recent = allStudents.slice().reverse().slice(0, 8);

  if (recent.length === 0) {
    activityDiv.innerHTML = '<div class="empty-state"><p>No activity yet</p></div>';
    return;
  }

  activityDiv.innerHTML = recent.map(function(s) {
    var timeStr = s.timestamp ? new Date(s.timestamp).toLocaleDateString() : 'Unknown';
    return '<div class="activity-item">' +
      '<div class="activity-icon">📝</div>' +
      '<div class="activity-text"><strong>' + escapeHtml(s.name) + '</strong> registered for <span style="color:var(--red)">' + escapeHtml(s.course || 'N/A') + '</span></div>' +
      '<div class="activity-time">' + timeStr + '</div>' +
      '</div>';
  }).join('');
}

/* ==============================
   STUDENTS PAGE
   ============================== */
var sortField = '';
var sortDir = 1;

function renderStudents(searchTerm) {
  var tbody = document.getElementById('students-tbody');
  var noStudents = document.getElementById('no-students');
  var data = allStudents.slice();

  if (searchTerm) {
    var term = searchTerm.toLowerCase();
    data = data.filter(function(s) {
      return (s.name || '').toLowerCase().indexOf(term) !== -1 ||
             (s.email || '').toLowerCase().indexOf(term) !== -1 ||
             (s.course || '').toLowerCase().indexOf(term) !== -1;
    });
  }

  if (sortField) {
    data.sort(function(a, b) {
      var va = (a[sortField] || '').toLowerCase();
      var vb = (b[sortField] || '').toLowerCase();
      if (va < vb) return -1 * sortDir;
      if (va > vb) return 1 * sortDir;
      return 0;
    });
  }

  if (data.length === 0) {
    tbody.innerHTML = '';
    noStudents.style.display = 'block';
    return;
  }

  noStudents.style.display = 'none';
  tbody.innerHTML = data.map(function(s, i) {
    var timeStr = s.timestamp ? new Date(s.timestamp).toLocaleDateString() : '—';
    return '<tr>' +
      '<td>' + escapeHtml(s.name || '—') + '</td>' +
      '<td>' + escapeHtml(s.email || '—') + '</td>' +
      '<td>' + escapeHtml(s.phone || '—') + '</td>' +
      '<td>' + escapeHtml(s.course || '—') + '</td>' +
      '<td>' + timeStr + '</td>' +
      '<td><button class="btn-danger" onclick="deleteStudent(' + i + ')">Delete</button></td>' +
      '</tr>';
  }).join('');
}

document.getElementById('student-search').addEventListener('input', function() {
  renderStudents(this.value);
});

document.querySelectorAll('.sortable').forEach(function(th) {
  th.addEventListener('click', function() {
    var field = th.getAttribute('data-sort');
    if (sortField === field) { sortDir *= -1; }
    else { sortField = field; sortDir = 1; }
    renderStudents(document.getElementById('student-search').value);
  });
});

function deleteStudent(index) {
  if (!confirm('Delete this registration?')) return;
  allStudents.splice(index, 1);
  localStorage.setItem('bbc_registrations', JSON.stringify(allStudents));
  renderStudents(document.getElementById('student-search').value);
  updateOverview();
}

/* ==============================
   EXPORT CSV
   ============================== */
document.getElementById('export-btn').addEventListener('click', function() {
  if (allStudents.length === 0) return;
  var headers = ['Name','Email','Phone','Course','Message','Date'];
  var rows = allStudents.map(function(s) {
    return [
      '"' + (s.name || '') + '"',
      '"' + (s.email || '') + '"',
      '"' + (s.phone || '') + '"',
      '"' + (s.course || '') + '"',
      '"' + (s.message || '') + '"',
      '"' + (s.timestamp || '') + '"'
    ].join(',');
  });
  var csv = headers.join(',') + '\n' + rows.join('\n');
  var blob = new Blob([csv], { type: 'text/csv' });
  var url = URL.createObjectURL(blob);
  var a = document.createElement('a');
  a.href = url; a.download = 'bbc_students_' + Date.now() + '.csv';
  a.click(); URL.revokeObjectURL(url);
});

/* ==============================
   COURSE STATS
   ============================== */
function renderCourseStats() {
  var courseCounts = {};
  allStudents.forEach(function(s) {
    var c = s.course || 'Unspecified';
    courseCounts[c] = (courseCounts[c] || 0) + 1;
  });

  var maxCount = Math.max.apply(null, Object.values(courseCounts).concat([1]));
  var container = document.getElementById('course-stats');

  var courses = [
    'Beginner English','Intermediate English','Advanced English',
    'Business English','IELTS Preparation','TOEFL Preparation',
    'Conversation Courses','Speaking Fluency','Kids English Programme'
  ];

  container.innerHTML = courses.map(function(c) {
    var count = courseCounts[c] || 0;
    var pct = (count / maxCount * 100).toFixed(0);
    return '<div class="course-stat-item">' +
      '<h4>' + c + '</h4>' +
      '<div class="course-count">' + count + '</div>' +
      '<div class="course-bar"><div class="course-bar-fill" style="width:' + pct + '%"></div></div>' +
      '</div>';
  }).join('');
}

/* ==============================
   SETTINGS
   ============================== */
function loadSettings() {
  document.getElementById('gs-script-url').value = getGoogleScriptUrl();
  var creds = getCredentials();
  document.getElementById('admin-user-setting').value = creds.username;
}

document.getElementById('save-settings').addEventListener('click', function() {
  var url = document.getElementById('gs-script-url').value.trim();
  var user = document.getElementById('admin-user-setting').value.trim();
  var pass = document.getElementById('admin-pass-setting').value;

  setGoogleScriptUrl(url);
  if (user) setCredentials(user, pass || null);

  var saved = document.getElementById('settings-saved');
  saved.style.display = 'block';
  setTimeout(function() { saved.style.display = 'none'; }, 3000);
});

/* ==============================
   UTILS
   ============================== */
function escapeHtml(str) {
  var div = document.createElement('div');
  div.appendChild(document.createTextNode(str));
  return div.innerHTML;
}