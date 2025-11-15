// Data Storage (In-Memory)
let currentUser = null;
let users = [
  {
    id: 'user-1',
    name: 'Sarah Johnson',
    email: 'sarah@example.com',
    password: 'password123',
    createdAt: '2025-11-01'
  }
];

const moodsData = [
  { value: 'happy', label: 'Happy', emoji: '😊', color: '#FFD93D', category: 'positive' },
  { value: 'sad', label: 'Sad', emoji: '😢', color: '#6C8EBF', category: 'negative' },
  { value: 'anxious', label: 'Anxious', emoji: '😰', color: '#FF6B6B', category: 'negative' },
  { value: 'calm', label: 'Calm', emoji: '😌', color: '#95E1D3', category: 'positive' },
  { value: 'stressed', label: 'Stressed', emoji: '😤', color: '#FF8C42', category: 'negative' },
  { value: 'confident', label: 'Confident', emoji: '😎', color: '#6BCF7F', category: 'positive' },
  { value: 'grateful', label: 'Grateful', emoji: '🙏', color: '#C44569', category: 'positive' }
];

const tagsData = [
  { id: 'tag-1', name: 'school', emoji: '📚' },
  { id: 'tag-2', name: 'work', emoji: '💼' },
  { id: 'tag-3', name: 'friends', emoji: '👥' },
  { id: 'tag-4', name: 'exercise', emoji: '🏃' },
  { id: 'tag-5', name: 'sleep', emoji: '😴' },
  { id: 'tag-6', name: 'food', emoji: '🍽️' },
  { id: 'tag-7', name: 'family', emoji: '👨‍👩‍👧‍👦' }
];

let entries = [
  {
    id: 'entry-1',
    userId: 'user-1',
    date: '2025-11-10',
    mood: 'anxious',
    text: 'Woke up worried about the data structures midterm tomorrow. Didn\'t sleep well.',
    tags: ['school', 'sleep'],
    sentiment: 'negative',
    timestamp: '2025-11-10T08:00:00Z'
  },
  {
    id: 'entry-2',
    userId: 'user-1',
    date: '2025-11-10',
    mood: 'calm',
    text: 'Had lunch with friends. Talked about the exam and realized I\'m more prepared than I thought. Feeling better.',
    tags: ['friends', 'food'],
    sentiment: 'positive',
    timestamp: '2025-11-10T12:30:00Z'
  },
  {
    id: 'entry-3',
    userId: 'user-1',
    date: '2025-11-09',
    mood: 'confident',
    text: 'Finished reviewing all practice problems. I think I\'m ready for the midterm!',
    tags: ['school', 'exercise'],
    sentiment: 'positive',
    timestamp: '2025-11-09T17:00:00Z'
  },
  {
    id: 'entry-4',
    userId: 'user-1',
    date: '2025-11-08',
    mood: 'stressed',
    text: 'Long day at work. Lots of emails and meetings. Need to relax tonight.',
    tags: ['work'],
    sentiment: 'negative',
    timestamp: '2025-11-08T18:00:00Z'
  },
  {
    id: 'entry-5',
    userId: 'user-1',
    date: '2025-11-07',
    mood: 'happy',
    text: 'Great day! Went for a run in the morning, had coffee with my best friend, and finished my project early.',
    tags: ['exercise', 'friends', 'work'],
    sentiment: 'positive',
    timestamp: '2025-11-07T19:00:00Z'
  }
];

// Current state
let currentView = 'login';
let selectedMood = null;
let selectedTags = [];
let selectedEntry = null;
let currentMonth = new Date().getMonth();
let currentYear = new Date().getFullYear();

// Helper Functions
function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => {
    toast.classList.remove('show');
  }, 3000);
}

function generateId() {
  return 'id-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9);
}

function getMoodData(moodValue) {
  return moodsData.find(m => m.value === moodValue);
}

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 18) return 'Good afternoon';
  return 'Good evening';
}

function formatDate(dateString) {
  const date = new Date(dateString);
  const options = { month: 'short', day: 'numeric', year: 'numeric' };
  return date.toLocaleDateString('en-US', options);
}

function getUserEntries() {
  if (!currentUser) return [];
  return entries.filter(e => e.userId === currentUser.id);
}

// Authentication
function handleLogin(e) {
  e.preventDefault();
  const email = document.getElementById('login-email').value;
  const password = document.getElementById('login-password').value;
  
  const user = users.find(u => u.email === email && u.password === password);
  
  if (user) {
    currentUser = user;
    showApp();
    showToast('Welcome back, ' + user.name + '!');
  } else {
    showToast('Invalid email or password');
  }
}

function handleSignup(e) {
  e.preventDefault();
  const name = document.getElementById('signup-name').value;
  const email = document.getElementById('signup-email').value;
  const password = document.getElementById('signup-password').value;
  const confirm = document.getElementById('signup-confirm').value;
  
  if (password !== confirm) {
    showToast('Passwords do not match');
    return;
  }
  
  if (users.find(u => u.email === email)) {
    showToast('Email already exists');
    return;
  }
  
  const newUser = {
    id: generateId(),
    name,
    email,
    password,
    createdAt: new Date().toISOString().split('T')[0]
  };
  
  users.push(newUser);
  currentUser = newUser;
  showApp();
  showToast('Account created successfully!');
}

function handleLogout() {
  currentUser = null;
  document.getElementById('app-container').classList.remove('active');
  document.getElementById('login-page').classList.add('active');
  document.getElementById('signup-page').classList.remove('active');
  document.getElementById('login-form').reset();
  showToast('Logged out successfully');
}

function showApp() {
  document.getElementById('login-page').classList.remove('active');
  document.getElementById('signup-page').classList.remove('active');
  document.getElementById('app-container').classList.add('active');
  
  navigateToPage('home');
  updateDashboard();
}

// Navigation
function navigateToPage(page) {
  document.querySelectorAll('.content-page').forEach(p => p.classList.remove('active'));
  document.getElementById(page + '-page').classList.add('active');
  
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  const navItem = document.querySelector(`[data-page="${page}"]`);
  if (navItem) navItem.classList.add('active');
  
  if (page === 'home') updateDashboard();
  if (page === 'calendar') renderCalendar();
  if (page === 'analytics') renderAnalytics();
  if (page === 'settings') updateSettings();
}

// Dashboard
function updateDashboard() {
  if (!currentUser) return;
  
  // Update greeting
  document.getElementById('greeting').textContent = getGreeting() + ', ' + currentUser.name + '!';
  document.getElementById('user-name-header').textContent = currentUser.name;
  
  // Update date
  const today = new Date();
  const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  document.getElementById('current-date').textContent = today.toLocaleDateString('en-US', options);
  
  // Render quick mood selector
  renderQuickMoodSelector();
  
  // Update stats
  updateStats();
  
  // Render recent entries
  renderRecentEntries();
  
  // Render weekly chart
  renderWeeklyChart();
}

function renderQuickMoodSelector() {
  const container = document.getElementById('quick-mood-grid');
  container.innerHTML = '';
  
  moodsData.forEach(mood => {
    const btn = document.createElement('div');
    btn.className = 'mood-option';
    btn.innerHTML = `
      <div class="mood-emoji">${mood.emoji}</div>
      <div class="mood-label">${mood.label}</div>
    `;
    btn.onclick = () => quickLogMood(mood.value);
    container.appendChild(btn);
  });
}

function quickLogMood(moodValue) {
  selectedMood = moodValue;
  document.getElementById('entry-date').value = new Date().toISOString().split('T')[0];
  document.getElementById('entry-text').value = '';
  selectedTags = [];
  navigateToPage('new-entry');
  renderMoodSelector();
  renderTagsSelector();
}

function updateStats() {
  const userEntries = getUserEntries();
  
  // Streak
  const streak = calculateStreak();
  document.getElementById('streak-count').textContent = streak;
  
  // Month entries
  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();
  const monthEntries = userEntries.filter(e => {
    const date = new Date(e.date);
    return date.getMonth() === currentMonth && date.getFullYear() === currentYear;
  });
  document.getElementById('month-entries').textContent = monthEntries.length;
  
  // Average mood
  const positiveMoods = monthEntries.filter(e => {
    const mood = getMoodData(e.mood);
    return mood && mood.category === 'positive';
  });
  const avgMood = monthEntries.length > 0 ? Math.round((positiveMoods.length / monthEntries.length) * 100) + '%' : '--';
  document.getElementById('avg-mood').textContent = avgMood;
}

function calculateStreak() {
  const userEntries = getUserEntries();
  if (userEntries.length === 0) return 0;
  
  const sortedDates = [...new Set(userEntries.map(e => e.date))].sort().reverse();
  const today = new Date().toISOString().split('T')[0];
  
  let streak = 0;
  let currentDate = new Date(today);
  
  for (let date of sortedDates) {
    const entryDate = currentDate.toISOString().split('T')[0];
    if (date === entryDate) {
      streak++;
      currentDate.setDate(currentDate.getDate() - 1);
    } else {
      break;
    }
  }
  
  return streak;
}

function renderRecentEntries() {
  const container = document.getElementById('recent-entries-list');
  const userEntries = getUserEntries().sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp)).slice(0, 5);
  
  if (userEntries.length === 0) {
    container.innerHTML = '<p class="text-secondary">No entries yet. Start by creating your first mood entry!</p>';
    return;
  }
  
  container.innerHTML = userEntries.map(entry => {
    const mood = getMoodData(entry.mood);
    return `
      <div class="entry-item" onclick="viewEntry('${entry.id}')">
        <div class="entry-header">
          <span class="entry-mood-emoji">${mood.emoji}</span>
          <span class="entry-date">${formatDate(entry.date)}</span>
        </div>
        <div class="entry-snippet">${entry.text}</div>
      </div>
    `;
  }).join('');
}

function renderWeeklyChart() {
  const canvas = document.getElementById('weekly-chart');
  const ctx = canvas.getContext('2d');
  const width = canvas.width;
  const height = canvas.height;
  
  ctx.clearRect(0, 0, width, height);
  
  // Get last 7 days
  const days = [];
  const today = new Date();
  for (let i = 6; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    days.push(date.toISOString().split('T')[0]);
  }
  
  // Count entries per day
  const userEntries = getUserEntries();
  const counts = days.map(day => userEntries.filter(e => e.date === day).length);
  
  const maxCount = Math.max(...counts, 1);
  const barWidth = width / 7 - 10;
  const barGap = 10;
  
  counts.forEach((count, i) => {
    const barHeight = (count / maxCount) * (height - 40);
    const x = i * (barWidth + barGap) + 5;
    const y = height - barHeight - 20;
    
    ctx.fillStyle = '#4A90E2';
    ctx.fillRect(x, y, barWidth, barHeight);
    
    // Day label
    ctx.fillStyle = '#666';
    ctx.font = '10px sans-serif';
    ctx.textAlign = 'center';
    const dayLabel = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][new Date(days[i]).getDay()];
    ctx.fillText(dayLabel, x + barWidth / 2, height - 5);
  });
}

// New Entry
function renderMoodSelector() {
  const container = document.getElementById('mood-selector');
  container.innerHTML = '';
  
  moodsData.forEach(mood => {
    const option = document.createElement('div');
    option.className = 'mood-option';
    if (selectedMood === mood.value) option.classList.add('selected');
    option.innerHTML = `
      <div class="mood-emoji">${mood.emoji}</div>
      <div class="mood-label">${mood.label}</div>
    `;
    option.onclick = () => {
      selectedMood = mood.value;
      renderMoodSelector();
    };
    container.appendChild(option);
  });
}

function renderTagsSelector() {
  const container = document.getElementById('tags-container');
  container.innerHTML = '';
  
  tagsData.forEach(tag => {
    const btn = document.createElement('button');
    btn.className = 'tag-btn';
    if (selectedTags.includes(tag.name)) btn.classList.add('active');
    btn.innerHTML = `${tag.emoji} ${tag.name}`;
    btn.onclick = () => toggleTag(tag.name);
    container.appendChild(btn);
  });
}

function toggleTag(tagName) {
  const index = selectedTags.indexOf(tagName);
  if (index > -1) {
    selectedTags.splice(index, 1);
  } else {
    selectedTags.push(tagName);
  }
  renderTagsSelector();
}

function saveEntry() {
  const date = document.getElementById('entry-date').value;
  const text = document.getElementById('entry-text').value;
  
  if (!selectedMood) {
    showToast('Please select a mood');
    return;
  }
  
  if (!text.trim()) {
    showToast('Please write something');
    return;
  }
  
  const mood = getMoodData(selectedMood);
  const sentiment = mood.category === 'positive' ? 'positive' : 'negative';
  
  const entry = {
    id: generateId(),
    userId: currentUser.id,
    date,
    mood: selectedMood,
    text,
    tags: [...selectedTags],
    sentiment,
    timestamp: new Date().toISOString()
  };
  
  entries.push(entry);
  showToast('Entry saved successfully! Great job maintaining your streak.');
  
  // Reset form
  selectedMood = null;
  selectedTags = [];
  document.getElementById('entry-text').value = '';
  
  navigateToPage('home');
}

function cancelEntry() {
  selectedMood = null;
  selectedTags = [];
  document.getElementById('entry-text').value = '';
  navigateToPage('home');
}

// Calendar
function renderCalendar() {
  const container = document.getElementById('calendar-grid');
  const monthYear = document.getElementById('calendar-month-year');
  
  const date = new Date(currentYear, currentMonth, 1);
  const monthName = date.toLocaleString('en-US', { month: 'long', year: 'numeric' });
  monthYear.textContent = monthName;
  
  container.innerHTML = '';
  
  // Add weekday headers
  const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  weekdays.forEach(day => {
    const header = document.createElement('div');
    header.className = 'calendar-weekday';
    header.textContent = day;
    container.appendChild(header);
  });
  
  // Get first day of month and number of days
  const firstDay = new Date(currentYear, currentMonth, 1).getDay();
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  
  // Add empty cells for days before month starts
  for (let i = 0; i < firstDay; i++) {
    const empty = document.createElement('div');
    empty.className = 'calendar-day empty';
    container.appendChild(empty);
  }
  
  // Add days of month
  const userEntries = getUserEntries();
  for (let day = 1; day <= daysInMonth; day++) {
    const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    const dayEntries = userEntries.filter(e => e.date === dateStr);
    
    const dayEl = document.createElement('div');
    dayEl.className = 'calendar-day';
    if (dayEntries.length > 0) dayEl.classList.add('has-entry');
    
    const dayNumber = document.createElement('div');
    dayNumber.className = 'day-number';
    dayNumber.textContent = day;
    dayEl.appendChild(dayNumber);
    
    if (dayEntries.length > 0) {
      const mood = getMoodData(dayEntries[0].mood);
      const moodEl = document.createElement('div');
      moodEl.className = 'day-mood';
      moodEl.textContent = mood.emoji;
      dayEl.appendChild(moodEl);
    }
    
    dayEl.onclick = () => {
      if (dayEntries.length > 0) {
        viewEntry(dayEntries[0].id);
      }
    };
    
    container.appendChild(dayEl);
  }
}

function changeMonth(delta) {
  currentMonth += delta;
  if (currentMonth < 0) {
    currentMonth = 11;
    currentYear--;
  } else if (currentMonth > 11) {
    currentMonth = 0;
    currentYear++;
  }
  renderCalendar();
}

// Entry Detail
function viewEntry(entryId) {
  selectedEntry = entries.find(e => e.id === entryId);
  if (!selectedEntry) return;
  
  const mood = getMoodData(selectedEntry.mood);
  
  document.getElementById('detail-mood-emoji').textContent = mood.emoji;
  document.getElementById('detail-mood-label').textContent = mood.label;
  document.getElementById('detail-date').textContent = formatDate(selectedEntry.date);
  document.getElementById('detail-text').textContent = selectedEntry.text;
  
  const tagsContainer = document.getElementById('detail-tags');
  tagsContainer.innerHTML = selectedEntry.tags.map(tagName => {
    const tag = tagsData.find(t => t.name === tagName);
    return `<span class="tag-btn">${tag ? tag.emoji : ''} ${tagName}</span>`;
  }).join('');
  
  const sentimentMap = {
    'positive': '😊 Positive',
    'negative': '😔 Negative',
    'neutral': '😐 Neutral'
  };
  document.getElementById('detail-sentiment').innerHTML = `<strong>Sentiment:</strong> ${sentimentMap[selectedEntry.sentiment]}`;
  
  navigateToPage('entry-detail');
}

function deleteEntry() {
  if (!selectedEntry) return;
  
  if (confirm('Are you sure you want to delete this entry?')) {
    entries = entries.filter(e => e.id !== selectedEntry.id);
    showToast('Entry deleted');
    navigateToPage('home');
  }
}

function editEntry() {
  if (!selectedEntry) return;
  
  // Pre-fill the new entry form with current entry data
  document.getElementById('entry-date').value = selectedEntry.date;
  document.getElementById('entry-text').value = selectedEntry.text;
  selectedMood = selectedEntry.mood;
  selectedTags = [...selectedEntry.tags];
  
  // Delete the old entry
  entries = entries.filter(e => e.id !== selectedEntry.id);
  
  // Navigate to edit
  navigateToPage('new-entry');
  renderMoodSelector();
  renderTagsSelector();
}

// Analytics
function renderAnalytics() {
  const timeRange = document.getElementById('time-range').value;
  const userEntries = getUserEntries();
  
  let filteredEntries = userEntries;
  const today = new Date();
  
  if (timeRange === 'week') {
    const weekAgo = new Date(today);
    weekAgo.setDate(weekAgo.getDate() - 7);
    filteredEntries = userEntries.filter(e => new Date(e.date) >= weekAgo);
  } else if (timeRange === 'month') {
    const monthAgo = new Date(today);
    monthAgo.setMonth(monthAgo.getMonth() - 1);
    filteredEntries = userEntries.filter(e => new Date(e.date) >= monthAgo);
  } else if (timeRange === '3months') {
    const threeMonthsAgo = new Date(today);
    threeMonthsAgo.setMonth(threeMonthsAgo.getMonth() - 3);
    filteredEntries = userEntries.filter(e => new Date(e.date) >= threeMonthsAgo);
  }
  
  renderMoodTrendChart(filteredEntries);
  renderMoodDistributionChart(filteredEntries);
  renderTopTags(filteredEntries);
  renderMoodStats(filteredEntries);
  renderInsights(filteredEntries);
}

function renderMoodTrendChart(entries) {
  const canvas = document.getElementById('mood-trend-chart');
  const ctx = canvas.getContext('2d');
  const width = canvas.width;
  const height = canvas.height;
  
  ctx.clearRect(0, 0, width, height);
  
  if (entries.length === 0) {
    ctx.fillStyle = '#999';
    ctx.font = '14px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('No data available', width / 2, height / 2);
    return;
  }
  
  // Group by date and calculate positivity score
  const dateMap = {};
  entries.forEach(entry => {
    if (!dateMap[entry.date]) dateMap[entry.date] = [];
    dateMap[entry.date].push(entry);
  });
  
  const sortedDates = Object.keys(dateMap).sort();
  const scores = sortedDates.map(date => {
    const dayEntries = dateMap[date];
    const positive = dayEntries.filter(e => getMoodData(e.mood).category === 'positive').length;
    return (positive / dayEntries.length) * 100;
  });
  
  // Draw line chart
  const padding = 40;
  const chartWidth = width - padding * 2;
  const chartHeight = height - padding * 2;
  
  ctx.strokeStyle = '#ddd';
  ctx.lineWidth = 1;
  
  // Grid lines
  for (let i = 0; i <= 4; i++) {
    const y = padding + (chartHeight / 4) * i;
    ctx.beginPath();
    ctx.moveTo(padding, y);
    ctx.lineTo(width - padding, y);
    ctx.stroke();
  }
  
  // Draw line
  ctx.strokeStyle = '#4A90E2';
  ctx.lineWidth = 2;
  ctx.beginPath();
  
  scores.forEach((score, i) => {
    const x = padding + (chartWidth / (scores.length - 1 || 1)) * i;
    const y = padding + chartHeight - (score / 100) * chartHeight;
    
    if (i === 0) {
      ctx.moveTo(x, y);
    } else {
      ctx.lineTo(x, y);
    }
  });
  
  ctx.stroke();
  
  // Draw points
  ctx.fillStyle = '#4A90E2';
  scores.forEach((score, i) => {
    const x = padding + (chartWidth / (scores.length - 1 || 1)) * i;
    const y = padding + chartHeight - (score / 100) * chartHeight;
    ctx.beginPath();
    ctx.arc(x, y, 4, 0, 2 * Math.PI);
    ctx.fill();
  });
}

function renderMoodDistributionChart(entries) {
  const canvas = document.getElementById('mood-distribution-chart');
  const ctx = canvas.getContext('2d');
  const width = canvas.width;
  const height = canvas.height;
  
  ctx.clearRect(0, 0, width, height);
  
  if (entries.length === 0) {
    ctx.fillStyle = '#999';
    ctx.font = '14px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('No data available', width / 2, height / 2);
    return;
  }
  
  // Count moods
  const moodCounts = {};
  entries.forEach(entry => {
    moodCounts[entry.mood] = (moodCounts[entry.mood] || 0) + 1;
  });
  
  const total = entries.length;
  const centerX = width / 2;
  const centerY = height / 2;
  const radius = Math.min(width, height) / 2 - 40;
  
  let currentAngle = -Math.PI / 2;
  
  Object.entries(moodCounts).forEach(([moodValue, count]) => {
    const mood = getMoodData(moodValue);
    const sliceAngle = (count / total) * 2 * Math.PI;
    
    ctx.fillStyle = mood.color;
    ctx.beginPath();
    ctx.moveTo(centerX, centerY);
    ctx.arc(centerX, centerY, radius, currentAngle, currentAngle + sliceAngle);
    ctx.closePath();
    ctx.fill();
    
    // Label
    const labelAngle = currentAngle + sliceAngle / 2;
    const labelX = centerX + Math.cos(labelAngle) * (radius + 20);
    const labelY = centerY + Math.sin(labelAngle) * (radius + 20);
    
    ctx.fillStyle = '#333';
    ctx.font = '12px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(mood.emoji, labelX, labelY);
    
    currentAngle += sliceAngle;
  });
}

function renderTopTags(entries) {
  const container = document.getElementById('top-tags');
  
  if (entries.length === 0) {
    container.innerHTML = '<p class="text-secondary">No data available</p>';
    return;
  }
  
  const tagCounts = {};
  entries.forEach(entry => {
    entry.tags.forEach(tag => {
      tagCounts[tag] = (tagCounts[tag] || 0) + 1;
    });
  });
  
  const sorted = Object.entries(tagCounts).sort((a, b) => b[1] - a[1]).slice(0, 5);
  
  container.innerHTML = sorted.map(([tagName, count]) => {
    const tag = tagsData.find(t => t.name === tagName);
    return `
      <div class="tag-stat">
        <span class="tag-name">${tag ? tag.emoji : ''} ${tagName}</span>
        <span class="tag-count">${count} times</span>
      </div>
    `;
  }).join('');
}

function renderMoodStats(entries) {
  const container = document.getElementById('mood-stats');
  
  if (entries.length === 0) {
    container.innerHTML = '<p class="text-secondary">No data available</p>';
    return;
  }
  
  const moodCounts = {};
  entries.forEach(entry => {
    moodCounts[entry.mood] = (moodCounts[entry.mood] || 0) + 1;
  });
  
  const sorted = Object.entries(moodCounts).sort((a, b) => b[1] - a[1]);
  const mostFrequent = sorted[0];
  const leastFrequent = sorted[sorted.length - 1];
  
  const mostMood = getMoodData(mostFrequent[0]);
  const leastMood = getMoodData(leastFrequent[0]);
  
  container.innerHTML = `
    <div class="mood-stat-item">
      <strong>Most frequent mood:</strong> ${mostMood.emoji} ${mostMood.label} (${mostFrequent[1]} times)
    </div>
    <div class="mood-stat-item">
      <strong>Least frequent mood:</strong> ${leastMood.emoji} ${leastMood.label} (${leastFrequent[1]} times)
    </div>
  `;
}

function renderInsights(entries) {
  const container = document.getElementById('insights-list');
  
  const insights = [];
  
  if (entries.length === 0) {
    container.innerHTML = '<p class="text-secondary">Log more entries to see insights!</p>';
    return;
  }
  
  // Check for exercise correlation
  const exerciseEntries = entries.filter(e => e.tags.includes('exercise'));
  if (exerciseEntries.length > 0) {
    const positiveExercise = exerciseEntries.filter(e => getMoodData(e.mood).category === 'positive').length;
    const percentage = Math.round((positiveExercise / exerciseEntries.length) * 100);
    insights.push(`Exercise days show ${percentage}% positive moods 🏃`);
  }
  
  // Check for work stress
  const workEntries = entries.filter(e => e.tags.includes('work'));
  if (workEntries.length > 0) {
    const stressedWork = workEntries.filter(e => e.mood === 'stressed' || e.mood === 'anxious').length;
    if (stressedWork > workEntries.length / 2) {
      insights.push('Work days tend to be more stressful. Consider relaxation techniques 💼');
    }
  }
  
  // Day of week pattern
  const dayMoods = {};
  entries.forEach(entry => {
    const day = new Date(entry.date).getDay();
    if (!dayMoods[day]) dayMoods[day] = [];
    dayMoods[day].push(entry);
  });
  
  const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  Object.entries(dayMoods).forEach(([day, dayEntries]) => {
    const negative = dayEntries.filter(e => getMoodData(e.mood).category === 'negative').length;
    if (negative > dayEntries.length * 0.6) {
      insights.push(`You tend to feel more down on ${dayNames[day]}s 📅`);
    }
  });
  
  if (insights.length === 0) {
    insights.push('Keep logging your moods to discover patterns!');
    insights.push('Try adding more tags to get better insights');
  }
  
  container.innerHTML = insights.map(insight => `
    <div class="insight-item">${insight}</div>
  `).join('');
}

// Settings
function updateSettings() {
  if (!currentUser) return;
  
  document.getElementById('profile-name').textContent = currentUser.name;
  document.getElementById('profile-email').textContent = currentUser.email;
}

function toggleDarkMode() {
  const isDark = document.body.getAttribute('data-theme') === 'dark';
  document.body.setAttribute('data-theme', isDark ? 'light' : 'dark');
}

function exportData() {
  const userEntries = getUserEntries();
  const data = {
    user: currentUser,
    entries: userEntries,
    exportDate: new Date().toISOString()
  };
  
  const json = JSON.stringify(data, null, 2);
  const blob = new Blob([json], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  
  const a = document.createElement('a');
  a.href = url;
  a.download = 'mymood-data.json';
  a.click();
  
  showToast('Data exported successfully!');
}

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
  // Auth
  document.getElementById('login-form').addEventListener('submit', handleLogin);
  document.getElementById('signup-form').addEventListener('submit', handleSignup);
  document.getElementById('show-signup').addEventListener('click', (e) => {
    e.preventDefault();
    document.getElementById('login-page').classList.remove('active');
    document.getElementById('signup-page').classList.add('active');
  });
  document.getElementById('show-login').addEventListener('click', (e) => {
    e.preventDefault();
    document.getElementById('signup-page').classList.remove('active');
    document.getElementById('login-page').classList.add('active');
  });
  
  // Navigation
  document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', () => {
      const page = item.getAttribute('data-page');
      navigateToPage(page);
    });
  });
  
  // New Entry
  document.getElementById('new-entry-fab').addEventListener('click', () => {
    selectedMood = null;
    selectedTags = [];
    document.getElementById('entry-date').value = new Date().toISOString().split('T')[0];
    document.getElementById('entry-text').value = '';
    navigateToPage('new-entry');
    renderMoodSelector();
    renderTagsSelector();
  });
  
  document.getElementById('save-entry').addEventListener('click', saveEntry);
  document.getElementById('cancel-entry').addEventListener('click', cancelEntry);
  
  // Calendar
  document.getElementById('prev-month').addEventListener('click', () => changeMonth(-1));
  document.getElementById('next-month').addEventListener('click', () => changeMonth(1));
  
  // Entry Detail
  document.getElementById('back-from-detail').addEventListener('click', () => navigateToPage('calendar'));
  document.getElementById('delete-entry-btn').addEventListener('click', deleteEntry);
  document.getElementById('edit-entry-btn').addEventListener('click', editEntry);
  
  // Analytics
  document.getElementById('time-range').addEventListener('change', renderAnalytics);
  
  // Settings
  document.getElementById('dark-mode-toggle').addEventListener('change', toggleDarkMode);
  document.getElementById('export-data').addEventListener('click', exportData);
  document.getElementById('logout-btn').addEventListener('click', handleLogout);
  
  // Initialize
  const today = new Date();
  currentMonth = today.getMonth();
  currentYear = today.getFullYear();
});