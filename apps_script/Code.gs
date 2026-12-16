/**
 * Google Apps Script Web App Backend for KTLT IT26M (C# .NET 8)
 * Spreadsheet ID: 1r9aYG_Z3WT5yPFGZk-DX8eZUxyqnzNn6elqhh1pfiUU
 *
 * HƯỚNG DẪN TRIỂN KHAI (1 LẦN):
 * 1. Mở Google Sheet KTLT_IT26M -> Tiện ích mở rộng (Extensions) -> Apps Script.
 * 2. Dán toàn bộ mã này vào Code.gs và Lưu.
 * 3. Nhấn Triển khai (Deploy) -> Tùy chọn triển khai mới (New deployment) -> Loại: Ứng dụng web (Web app).
 *    - Thực thi dưới dạng (Execute as): Tôi (Me)
 *    - Ai có quyền truy cập (Who has access): Bất kỳ ai (Anyone)
 * 4. Copy URL Web App (/exec) dán vào biến APPS_SCRIPT_URL trong tệp js/learner_sync.js.
 */

const SPREADSHEET_ID = '1r9aYG_Z3WT5yPFGZk-DX8eZUxyqnzNn6elqhh1pfiUU';
const ALLOWED_DOMAIN = '@donga.edu.vn';

function getOrCreateSheet(ss, name, headers) {
  let sheet = ss.getSheetByName(name);
  if (!sheet) {
    sheet = ss.insertSheet(name);
    sheet.appendRow(headers);
    sheet.getRange(1, 1, 1, headers.length).setFontWeight('bold').setBackground('#1e3a8a').setFontColor('#ffffff');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function jsonResponse(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function doGet(e) {
  try {
    const action = (e && e.parameter && e.parameter.action) || 'ping';
    if (action === 'ping') {
      return jsonResponse({ ok: true, service: 'KTLT_IT26M_Tracker', time: new Date().toISOString() });
    }

    const email = String((e.parameter && e.parameter.email) || '').trim().toLowerCase();
    if (!email.endsWith(ALLOWED_DOMAIN)) {
      return jsonResponse({ ok: false, error: 'Chi ho tro email @donga.edu.vn' });
    }

    if (action === 'get_progress') {
      const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
      const snapSheet = getOrCreateSheet(ss, 'ProgressSnapshot', ['Email', 'StateJson', 'UpdatedAt']);
      const rows = snapSheet.getDataRange().getValues();
      for (let i = 1; i < rows.length; i++) {
        if (String(rows[i][0]).trim().toLowerCase() === email) {
          return jsonResponse({
            ok: true,
            email: email,
            state: JSON.parse(rows[i][1] || '{}'),
            updatedAt: rows[i][2]
          });
        }
      }
      return jsonResponse({ ok: true, email: email, state: null });
    }

    return jsonResponse({ ok: false, error: 'Unknown action' });
  } catch (err) {
    return jsonResponse({ ok: false, error: String(err) });
  }
}

function doPost(e) {
  try {
    const raw = (e && e.postData && e.postData.contents) ? e.postData.contents : '{}';
    const data = JSON.parse(raw);
    const email = String(data.email || '').trim().toLowerCase();
    const name = String(data.name || '').trim();
    const action = String(data.action || 'log_activity');

    if (action === 'midterm_submit') {
      const ssMid = SpreadsheetApp.openById(SPREADSHEET_ID);
      const mSheet = getOrCreateSheet(ssMid, 'Diem_Giua_Ky', [
        'Thời gian nộp', 'Họ và tên sinh viên', 'Mã sinh viên (MSSV)', 'Lớp sinh hoạt',
        'Lần thi', 'Điểm (Thang 10)', 'Số câu đúng', 'Tổng số câu',
        'Thời gian làm bài', 'Tỷ lệ hoàn thành', 'Số lần rời màn hình (Vi phạm)'
      ]);
      mSheet.appendRow([
        data.submitTime || Utilities.formatDate(new Date(), 'GMT+7', 'dd/MM/yyyy HH:mm:ss'),
        data.fullName || '',
        data.studentId || '',
        data.className || '',
        'Lần ' + (data.attemptNumber || 1),
        Number(data.score10 || 0),
        Number(data.correctCount || 0),
        Number(data.totalQuestions || 70),
        data.timeSpent || '',
        data.completionRate || '',
        Number(data.violations || 0)
      ]);
      return jsonResponse({ ok: true, sheet: 'Diem_Giua_Ky' });
    }

    if (!email || !email.endsWith(ALLOWED_DOMAIN)) {
      return jsonResponse({ ok: false, error: 'Email khong thuoc mien @donga.edu.vn' });
    }

    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    const now = new Date();

    // 1. Cap nhat danh sach nguoi hoc (Learners)
    const learnerSheet = getOrCreateSheet(ss, 'Learners', [
      'Email', 'HoTen', 'LanDangNhapDau', 'HoatDongGanNhat', 'SoBaiHoanThanh', 'DiemTichLuy'
    ]);
    const lRows = learnerSheet.getDataRange().getValues();
    let foundRow = -1;
    for (let i = 1; i < lRows.length; i++) {
      if (String(lRows[i][0]).trim().toLowerCase() === email) {
        foundRow = i + 1;
        break;
      }
    }
    const completedCount = Number(data.completedCount || 0);
    const totalPoints = Number(data.totalPoints || 0);

    if (foundRow === -1) {
      learnerSheet.appendRow([email, name, now, now, completedCount, totalPoints]);
    } else {
      if (name) learnerSheet.getRange(foundRow, 2).setValue(name);
      learnerSheet.getRange(foundRow, 4).setValue(now);
      if (data.completedCount !== undefined) learnerSheet.getRange(foundRow, 5).setValue(completedCount);
      if (data.totalPoints !== undefined) learnerSheet.getRange(foundRow, 6).setValue(totalPoints);
    }

    // 2. Ghi nhat ky hoat dong (ActivityLog)
    const logSheet = getOrCreateSheet(ss, 'ActivityLog', [
      'ThoiGian', 'Email', 'HoTen', 'BuoiHoc', 'LoaiHoatDong', 'MaMuc', 'ChiTiet', 'KetQua'
    ]);
    logSheet.appendRow([
      now,
      email,
      name,
      data.session || '',
      action,
      data.itemId || '',
      data.detail || '',
      data.score !== undefined ? String(data.score) : ''
    ]);

    // 3. Luu snapshot tien do tong the (ProgressSnapshot) neu co
    if (data.stateSnapshot) {
      const snapSheet = getOrCreateSheet(ss, 'ProgressSnapshot', ['Email', 'StateJson', 'UpdatedAt']);
      const sRows = snapSheet.getDataRange().getValues();
      let snapRow = -1;
      for (let i = 1; i < sRows.length; i++) {
        if (String(sRows[i][0]).trim().toLowerCase() === email) {
          snapRow = i + 1;
          break;
        }
      }
      const jsonStr = JSON.stringify(data.stateSnapshot);
      if (snapRow === -1) {
        snapSheet.appendRow([email, jsonStr, now]);
      } else {
        snapSheet.getRange(snapRow, 2).setValue(jsonStr);
        snapSheet.getRange(snapRow, 3).setValue(now);
      }
    }

    return jsonResponse({ ok: true, action: action, timestamp: now.toISOString() });
  } catch (err) {
    return jsonResponse({ ok: false, error: String(err) });
  }
}
