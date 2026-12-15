// ============================================================================
// LEARNER AUTHENTICATION (@donga.edu.vn via Google Identity Services)
// & GOOGLE SHEETS ACTIVITY SYNC + PROGRESS DASHBOARD
// ============================================================================

const LEARNER_CONFIG = {
  // Thay bằng Google OAuth Client ID thật từ Google Cloud Console:
  GOOGLE_CLIENT_ID: '434340719082-vutio93tse688iqsafec15aaamr3sg0j.apps.googleusercontent.com',
  // Thay bằng URL Web App (/exec) sau khi Deploy apps_script/Code.gs:
  APPS_SCRIPT_URL: 'https://script.google.com/macros/s/AKfycbzWPdXCdPumVycC1Y-P6Te3Osd0wdbL1LULeFIaWcpSTxa7DgGpBvrlUXXUTr_xbu3F1g/exec',
  ALLOWED_DOMAIN: '@donga.edu.vn',
  STORAGE_AUTH_KEY: 'uda_ktlt_learner_auth_v1',
  STORAGE_ACTIVITY_KEY: 'uda_ktlt_learner_activity_v1',
  STORAGE_COMPLETED_SESSIONS_KEY: 'uda_ktlt_completed_sessions_v1'
};

function getStoredLearner() {
  try {
    const raw = localStorage.getItem(LEARNER_CONFIG.STORAGE_AUTH_KEY);
    if (!raw) return null;
    const user = JSON.parse(raw);
    if (user && user.email && user.email.toLowerCase().endsWith(LEARNER_CONFIG.ALLOWED_DOMAIN)) {
      return user;
    }
    return null;
  } catch (e) {
    return null;
  }
}

function saveLearnerSession(user) {
  localStorage.setItem(LEARNER_CONFIG.STORAGE_AUTH_KEY, JSON.stringify(user));
  updateHeaderAuthUI();
  renderLearnerDashboard();
}

function logoutLearner() {
  localStorage.removeItem(LEARNER_CONFIG.STORAGE_AUTH_KEY);
  if (window.google && google.accounts && google.accounts.id) {
    google.accounts.id.disableAutoSelect();
  }
  updateHeaderAuthUI();
  renderLearnerDashboard();
}
window.logoutLearner = logoutLearner;

function decodeJwtPayload(token) {
  try {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(
      atob(base64).split('').map(c => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2)).join('')
    );
    return JSON.parse(jsonPayload);
  } catch (e) {
    return null;
  }
}

function handleGoogleCredentialResponse(response) {
  const payload = decodeJwtPayload(response.credential);
  const errEl = document.getElementById('authModalError');
  if (!payload || !payload.email) {
    if (errEl) {
      errEl.textContent = 'Không đọc được thông tin tài khoản Google. Vui lòng thử lại.';
      errEl.style.display = 'block';
    }
    return;
  }

  const email = String(payload.email).trim().toLowerCase();
  if (!payload.email_verified || !email.endsWith(LEARNER_CONFIG.ALLOWED_DOMAIN)) {
    if (errEl) {
      errEl.textContent = `Từ chối đăng nhập: "${email}" không thuộc hệ thống @donga.edu.vn hoặc chưa xác thực.`;
      errEl.style.display = 'block';
    }
    return;
  }

  const user = {
    email: email,
    name: payload.name || email.split('@')[0],
    picture: payload.picture || '',
    sub: payload.sub || '',
    verified: true,
    loginAt: new Date().toISOString()
  };

  if (errEl) errEl.style.display = 'none';
  saveLearnerSession(user);
  closeAuthModal();
  logLearnerActivity('login', {
    session: AppState.currentChapter,
    itemId: 'google-sso',
    detail: 'Đăng nhập thành công qua Google (@donga.edu.vn)'
  });
}
window.handleGoogleCredentialResponse = handleGoogleCredentialResponse;

function initGoogleAuth() {
  updateHeaderAuthUI();
  const clientId = LEARNER_CONFIG.GOOGLE_CLIENT_ID;
  const isConfigured = clientId && !clientId.startsWith('YOUR_GOOGLE_CLIENT_ID');

  if (isConfigured && window.google && google.accounts && google.accounts.id) {
    google.accounts.id.initialize({
      client_id: clientId,
      callback: handleGoogleCredentialResponse,
      hosted_domain: 'donga.edu.vn',
      auto_select: true
    });
    const btnContainer = document.getElementById('googleSignInBtnContainer');
    if (btnContainer) {
      google.accounts.id.renderButton(btnContainer, {
        theme: 'outline',
        size: 'large',
        width: 300,
        text: 'signin_with',
        locale: 'vi'
      });
    }
  }
}

function openAuthModal() {
  const modal = document.getElementById('learnerAuthModal');
  if (!modal) return;
  const errEl = document.getElementById('authModalError');
  if (errEl) errEl.style.display = 'none';
  const fallbackBox = document.getElementById('authFallbackNotice');
  const isConfigured = LEARNER_CONFIG.GOOGLE_CLIENT_ID && !LEARNER_CONFIG.GOOGLE_CLIENT_ID.startsWith('YOUR_GOOGLE_CLIENT_ID');
  if (fallbackBox) {
    fallbackBox.style.display = isConfigured ? 'none' : 'block';
  }
  modal.style.display = 'flex';
}
window.openAuthModal = openAuthModal;

function closeAuthModal() {
  const modal = document.getElementById('learnerAuthModal');
  if (modal) modal.style.display = 'none';
}
window.closeAuthModal = closeAuthModal;

function submitLocalDongaLogin() {
  const input = document.getElementById('fallbackDongaEmail');
  const nameInput = document.getElementById('fallbackDongaName');
  const errEl = document.getElementById('authModalError');
  const email = (input ? input.value : '').trim().toLowerCase();
  const name = (nameInput ? nameInput.value : '').trim();

  if (!email.endsWith(LEARNER_CONFIG.ALLOWED_DOMAIN) || email.length <= LEARNER_CONFIG.ALLOWED_DOMAIN.length) {
    if (errEl) {
      errEl.textContent = 'Vui lòng nhập đúng email sinh viên @donga.edu.vn!';
      errEl.style.display = 'block';
    }
    return;
  }

  const user = {
    email: email,
    name: name || email.split('@')[0],
    picture: '',
    verified: false,
    loginAt: new Date().toISOString()
  };
  if (errEl) errEl.style.display = 'none';
  saveLearnerSession(user);
  closeAuthModal();
  logLearnerActivity('login', {
    session: AppState.currentChapter,
    itemId: 'donga-session',
    detail: 'Đăng nhập phiên học @donga.edu.vn'
  });
}
window.submitLocalDongaLogin = submitLocalDongaLogin;

function updateHeaderAuthUI() {
  const user = getStoredLearner();
  const btn = document.getElementById('headerAuthBtn');
  if (!btn) return;
  if (user) {
    btn.innerHTML = `<span>👤</span><span class="tutor-btn-label">${escapeHtml(user.name)}</span>`;
    btn.title = `Đã đăng nhập: ${user.email} (Nhấn để xem Tiến độ)`;
    btn.onclick = () => switchTab('dashboard');
  } else {
    btn.innerHTML = `<span>🔐</span><span class="tutor-btn-label">Đăng nhập @donga</span>`;
    btn.title = 'Đăng nhập bằng email @donga.edu.vn để lưu tiến độ';
    btn.onclick = () => openAuthModal();
  }
}

// ============================================================================
// ACTIVITY LOGGING & GOOGLE SHEET SYNC
// ============================================================================
function getActivityLog() {
  try {
    return JSON.parse(localStorage.getItem(LEARNER_CONFIG.STORAGE_ACTIVITY_KEY) || '[]');
  } catch (e) {
    return [];
  }
}

function getCompletedSessions() {
  try {
    return JSON.parse(localStorage.getItem(LEARNER_CONFIG.STORAGE_COMPLETED_SESSIONS_KEY) || '{}');
  } catch (e) {
    return {};
  }
}

function toggleSessionCompleted(sessionNum) {
  const user = getStoredLearner();
  if (!user) {
    openAuthModal();
    return;
  }
  const map = getCompletedSessions();
  const key = String(sessionNum);
  const nextState = !map[key];
  if (nextState) {
    map[key] = new Date().toISOString();
  } else {
    delete map[key];
  }
  localStorage.setItem(LEARNER_CONFIG.STORAGE_COMPLETED_SESSIONS_KEY, JSON.stringify(map));

  logLearnerActivity(nextState ? 'complete_lesson' : 'uncomplete_lesson', {
    session: sessionNum,
    itemId: `Buoi_${sessionNum}`,
    detail: nextState ? `Hoàn thành Buổi ${sessionNum}` : `Bỏ đánh dấu hoàn thành Buổi ${sessionNum}`
  });
  renderLearnerDashboard();
}
window.toggleSessionCompleted = toggleSessionCompleted;

function buildProgressSnapshot() {
  return {
    completedSessions: getCompletedSessions(),
    userAnswersCount: Object.keys(AppState.userAnswers || {}).length,
    exerciseSubmissions: typeof getStoredExerciseSubmissions === 'function' ? Object.keys(getStoredExerciseSubmissions()) : [],
    lab33Completed: JSON.parse(localStorage.getItem('completedExercises') || '[]')
  };
}

function logLearnerActivity(action, info = {}) {
  const user = getStoredLearner();
  const logs = getActivityLog();
  const entry = {
    timestamp: new Date().toISOString(),
    email: user ? user.email : 'guest',
    session: info.session || AppState.currentChapter || '',
    action: action,
    itemId: info.itemId || '',
    detail: info.detail || '',
    score: info.score !== undefined ? info.score : '',
    synced: false
  };

  logs.unshift(entry);
  if (logs.length > 100) logs.length = 100;
  localStorage.setItem(LEARNER_CONFIG.STORAGE_ACTIVITY_KEY, JSON.stringify(logs));

  // Gửi lên Google Apps Script nếu đã cấu hình URL và đã đăng nhập @donga.edu.vn
  if (user && LEARNER_CONFIG.APPS_SCRIPT_URL) {
    const snap = buildProgressSnapshot();
    const payload = {
      action: action,
      email: user.email,
      name: user.name,
      session: entry.session,
      itemId: entry.itemId,
      detail: entry.detail,
      score: entry.score,
      completedCount: snap.exerciseSubmissions.length + snap.lab33Completed.length,
      totalPoints: Object.keys(snap.completedSessions).length * 10,
      stateSnapshot: snap
    };
    fetch(LEARNER_CONFIG.APPS_SCRIPT_URL, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload)
    }).then(() => {
      entry.synced = true;
      localStorage.setItem(LEARNER_CONFIG.STORAGE_ACTIVITY_KEY, JSON.stringify(logs));
      if (AppState.currentTab === 'dashboard') renderLearnerDashboard();
    }).catch(() => { });
  }

  if (AppState.currentTab === 'dashboard') {
    renderLearnerDashboard();
  }
}
window.logLearnerActivity = logLearnerActivity;

// ============================================================================
// LEARNER PROGRESS & STATISTICS DASHBOARD
// ============================================================================
function renderLearnerDashboard() {
  const container = document.getElementById('learnerDashboardRoot');
  if (!container) return;

  const user = getStoredLearner();
  const logs = getActivityLog();
  const completedSessions = getCompletedSessions();
  const exSubs = typeof getStoredExerciseSubmissions === 'function' ? getStoredExerciseSubmissions() : {};
  const lab33Done = JSON.parse(localStorage.getItem('completedExercises') || '[]');
  const quizAnswered = Object.keys(AppState.userAnswers || {}).length;

  const activeSessions = [1, 2, 3, 4, 5, 6, 7, 8, 9];
  const doneSessCount = activeSessions.filter(s => Boolean(completedSessions[String(s)])).length;

  const authBanner = user
    ? `<div class="academic-card" style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:1rem; margin-bottom:1.25rem; border-left:4px solid var(--accent-green);">
        <div style="display:flex; align-items:center; gap:0.85rem;">
          ${user.picture ? `<img src="${escapeHtml(user.picture)}" alt="Avatar" style="width:44px; height:44px; border-radius:50%;">` : `<div style="width:44px; height:44px; border-radius:50%; background:var(--primary-blue); color:#fff; display:flex; align-items:center; justify-content:center; font-weight:700;">${escapeHtml(user.name.charAt(0).toUpperCase())}</div>`}
          <div>
            <h3 style="margin:0;">${escapeHtml(user.name)}</h3>
            <div style="font-size:0.85rem; color:var(--text-muted);">${escapeHtml(user.email)} • ${LEARNER_CONFIG.APPS_SCRIPT_URL ? '🟢 Đã kết nối Google Sheet' : '🟡 Lưu cục bộ (chưa gắn URL Apps Script)'}</div>
          </div>
        </div>
        <button type="button" class="slide-btn" style="background:var(--bg-subtle); color:var(--text-main); border:1px solid var(--border-color);" onclick="logoutLearner()">🚪 Đăng xuất</button>
      </div>`
    : `<div class="academic-card" style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:1rem; margin-bottom:1.25rem; border-left:4px solid var(--primary-blue);">
        <div>
          <h3 style="margin:0 0 0.25rem 0;">🔐 Chưa đăng nhập tài khoản @donga.edu.vn</h3>
          <p style="margin:0; font-size:0.88rem; color:var(--text-muted);">Đăng nhập một lần bằng email <code>@donga.edu.vn</code> để tự động ghi nhớ phiên và đồng bộ tiến độ lên Google Sheet.</p>
        </div>
        <button type="button" class="btn-download" onclick="openAuthModal()">🔐 Đăng nhập @donga.edu.vn</button>
      </div>`;

  const kpiHtml = `
    <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(200px, 1fr)); gap:1rem; margin-bottom:1.5rem;">
      <div class="academic-card" style="text-align:center;">
        <div style="font-size:1.8rem; font-weight:800; color:var(--primary-blue);">${doneSessCount} / ${activeSessions.length}</div>
        <div style="font-size:0.85rem; color:var(--text-muted);">Buổi học đã hoàn thành</div>
      </div>
      <div class="academic-card" style="text-align:center;">
        <div style="font-size:1.8rem; font-weight:800; color:var(--accent-green);">${Object.keys(exSubs).length + lab33Done.length}</div>
        <div style="font-size:0.85rem; color:var(--text-muted);">Bài tập đã hoàn thành</div>
      </div>
      <div class="academic-card" style="text-align:center;">
        <div style="font-size:1.8rem; font-weight:800; color:#8b5cf6;">${quizAnswered}</div>
        <div style="font-size:0.85rem; color:var(--text-muted);">Câu trắc nghiệm đã trả lời</div>
      </div>
      <div class="academic-card" style="text-align:center;">
        <div style="font-size:1.8rem; font-weight:800; color:#f59e0b;">${logs.length}</div>
        <div style="font-size:0.85rem; color:var(--text-muted);">Lượt hoạt động được ghi nhận</div>
      </div>
    </div>`;

  const sessionRows = activeSessions.map(s => {
    const meta = (typeof CHAPTER_METADATA !== 'undefined' && CHAPTER_METADATA[String(s)]) ? CHAPTER_METADATA[String(s)] : { title: `Buổi ${s}` };
    const isDone = Boolean(completedSessions[String(s)]);
    return `
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.75rem; padding:0.75rem 1rem; background:var(--bg-subtle); border-radius:8px; border:1px solid var(--border-color);">
        <div>
          <strong>${escapeHtml(meta.title)}</strong>
          <div style="font-size:0.8rem; color:var(--text-muted);">${isDone ? `✅ Đã hoàn thành lúc ${new Date(completedSessions[String(s)]).toLocaleString('vi-VN')}` : '⏳ Chưa đánh dấu hoàn thành'}</div>
        </div>
        <div style="display:flex; gap:0.5rem;">
          <button type="button" class="slide-btn" style="font-size:0.8rem; background:var(--bg-surface); color:var(--text-main); border:1px solid var(--border-color);" onclick="switchChapter(${s}); switchTab('overview');">📖 Vào học</button>
          <button type="button" class="slide-btn" style="font-size:0.8rem; background:${isDone ? 'var(--accent-green)' : 'var(--primary-blue)'};" onclick="toggleSessionCompleted(${s})">${isDone ? '✅ Đã hoàn thành' : '☑️ Đánh dấu hoàn thành'}</button>
        </div>
      </div>`;
  }).join('');

  const logRows = logs.slice(0, 15).map(l => `
    <tr>
      <td style="padding:0.5rem; border-bottom:1px solid var(--border-color); font-size:0.8rem;">${new Date(l.timestamp).toLocaleString('vi-VN')}</td>
      <td style="padding:0.5rem; border-bottom:1px solid var(--border-color); font-size:0.8rem;">Buổi ${escapeHtml(String(l.session || '-'))}</td>
      <td style="padding:0.5rem; border-bottom:1px solid var(--border-color); font-size:0.8rem;"><code>${escapeHtml(l.action)}</code></td>
      <td style="padding:0.5rem; border-bottom:1px solid var(--border-color); font-size:0.82rem;">${escapeHtml(l.detail || l.itemId)}</td>
      <td style="padding:0.5rem; border-bottom:1px solid var(--border-color); font-size:0.8rem;">${l.synced ? '🟢 Sheet' : '💾 Local'}</td>
    </tr>`).join('');

  container.innerHTML = `
    ${authBanner}
    ${kpiHtml}
    <div class="academic-card" style="margin-bottom:1.5rem;">
      <div class="card-header-styled">
        <span style="font-size:1.4rem;">📋</span>
        <h3>Tiến độ Hoàn thành Theo Từng Buổi Học</h3>
      </div>
      <div style="display:flex; flex-direction:column; gap:0.65rem;">
        ${sessionRows}
      </div>
    </div>
    <div class="academic-card">
      <div class="card-header-styled">
        <span style="font-size:1.4rem;">🕒</span>
        <h3>Nhật ký Hoạt động Gần đây (15 thao tác mới nhất)</h3>
      </div>
      ${logs.length ? `<div style="overflow-x:auto;"><table style="width:100%; border-collapse:collapse; text-align:left;">
        <thead><tr style="background:var(--bg-subtle);">
          <th style="padding:0.5rem;">Thời gian</th><th style="padding:0.5rem;">Buổi</th><th style="padding:0.5rem;">Loại</th><th style="padding:0.5rem;">Chi tiết</th><th style="padding:0.5rem;">Đồng bộ</th>
        </tr></thead>
        <tbody>${logRows}</tbody>
      </table></div>` : `<p style="color:var(--text-muted); margin:0;">Chưa có hoạt động nào được ghi nhận. Hãy làm trắc nghiệm, bài tập hoặc đánh dấu hoàn thành buổi học!</p>`}
    </div>`;
}
window.renderLearnerDashboard = renderLearnerDashboard;
