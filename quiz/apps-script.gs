// Google Apps Script לגיליון "בדרך - מבדק" (רק המבדק, /quiz).
// מדביקים ב-Extensions → Apps Script, שומרים, ואז:
// פעם ראשונה: Deploy → New deployment → Web app · Execute as: Me · Who has access: Anyone → Deploy.
// עדכון של קוד קיים: Deploy → Manage deployments → עיפרון → Version: New version → Deploy (הכתובת לא משתנה).
// מ-28.12.2026 הסקריפט גם שולח את המתנה במייל. לפני הפריסה: לבחור למעלה authorizeMail, ללחוץ Run ולאשר הרשאה.
// הכתובת שמתקבלת (מסתיימת ב-/exec) מוגדרת ב-SUBMIT_ENDPOINT בתוך quiz/quiz.js.

var HEADERS = ['code', 'submitted_at', 'pattern', 'second', 'answers', 'clicked', 'source', 'id', 'email'];

var WA_URL = 'https://wa.me/972505494326?text=';
var IG_URL = 'https://www.instagram.com/baderech_/';
var FIT_URL = 'https://baderech.vercel.app/fit?src=quiz-mail';
var GIFT_URL = 'https://baderech.vercel.app/quiz?gift=';
// הפירוט של כל דפוס. הכלים עצמם נמצאים רק בדף המתנה באתר.
var GIFTS = {
  "הפחד": {
    "key": "fear",
    "line": "אתה יודע מה להגיד. אתה פשוט לא אומר.",
    "mirror": "אתה קורא נכון את הרגע. אתה רואה את המבט, ולפעמים אפילו יודע שהיא מעוניינת. אבל בין לדעת לבין לעשות יש משהו שעוצר אותך. זה לא חוסר מיומנות. זה המחיר שאתה מדמיין ל״לא״.",
    "why": "הראש מתייחס לדחייה כאילו היא אומרת משהו עליך. בפועל, ״לא״ אומר בעיקר שזה לא התאים עכשיו. ככל שאתה מחכה יותר, ה״לא״ בראש גדל, והאמיתי נשאר קטן.",
    "tease": "השבוע תגלה שה״לא״ קטן ממה שחשבת. מה שלא תגלה לבד: למה הגוף עדיין קופא ברגע האמת, גם כשהראש כבר יודע. את זה רואים רק מהצד."
  },
  "הכלים": {
    "key": "tools",
    "line": "אתה רוצה. אתה פשוט לא יודע איך.",
    "mirror": "לא חסר לך אומץ. חסר לך מה להגיד אחרי ה״היי״, ואיך לקרוא אם היא מעוניינת. וזו החדשה הטובה: זה נלמד, כמו כל מיומנות.",
    "why": "לא כל קיפאון הוא פחד. מי שלא תרגל, נתקע. ומי שנתקע, מפסיק לנסות, וככה גם לא מתרגל. המעגל נשבר מתרגול קטן, לא מעוד ביטחון.",
    "tease": "הכלים פותחים שיחה. השלב הבא הוא לקרוא אותה: לדעת אם היא מעוניינת, ומתי לקחת את זה הלאה. את זה לומדים מול אנשים אמיתיים, לא מטקסט."
  },
  "ההצגה": {
    "key": "show",
    "line": "אתה שם. אבל עסוק בלהיראות טוב.",
    "mirror": "אתה ניגש, מדבר, לפעמים אפילו מצליח. אבל חלק גדול מהראש שלך בודק איך אתה נראה מהצד. ככה קשה להתחבר, כי היא מדברת עם הגרסה שאתה מציג.",
    "why": "להרשים זה בעצם לבקש אישור. וכשמחכים לאישור, אי אפשר באמת להקשיב. הניצחון הוא לא להיראות טוב. הוא להיות מעניין, כי אתה מתעניין.",
    "tease": "כשמפסיקים להופיע, נשארת שאלה: מי אתה כשאתה לא מנסה להרשים? זה החלק המעניין באמת, והוא לא נגמר בשבוע."
  },
  "החשבון": {
    "key": "ledger",
    "line": "אתה נחמד. ומחכה שזה ישתלם.",
    "mirror": "אתה נותן, עוזר ומקשיב, ובשקט מקווה שזה יקנה לך קרבה. רק שלא אמרת לה מה אתה רוצה. אז כשזה לא קורה, נשארת תחושה של ״נתתי ולא קיבלתי״.",
    "why": "נחמדות עם חשבון מרגישה לצד השני כמו לחץ, גם כשהיא לא יודעת להסביר למה. ומשיכה צריכה מישהו מולה: עם רצון, עם דעה, עם גבול.",
    "tease": "להגיד מה אתה רוצה זה רק ההתחלה. השאלה הגדולה יותר היא למה בכלל למדת שקרבה צריך להרוויח."
  }
};

// באנר ברוחב מלא. טבלה ולא div, כדי שייראה אותו דבר בכל תוכנות המייל.
function banner_(href, bg, color, title, sub) {
  return '<table role="presentation" dir="rtl" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 12px"><tr>' +
    '<td bgcolor="' + bg + '" style="background:' + bg + ';border:2px solid #1C1B18;text-align:right">' +
    '<a href="' + href + '" style="display:block;padding:18px 20px;color:' + color + ';text-decoration:none">' +
    '<span style="display:block;font:700 22px/1.3 Georgia,serif;color:' + color + '">' + title + ' &larr;</span>' +
    '<span style="display:block;font-size:15px;line-height:1.5;color:' + color + '">' + sub + '</span></a></td></tr></table>';
}

// להריץ פעם אחת מהעורך, כדי ש-Google יבקש אישור לשלוח מיילים. לא שולח כלום.
function authorizeMail() {
  Logger.log('נשארו להיום ' + MailApp.getRemainingDailyQuota() + ' מיילים');
}

function esc_(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }

// שולח את המתנה פעם אחת לכל מבדק, ורק למבדק שקיים בגיליון. הדפוס נלקח מהגיליון, לא מהבקשה,
// כדי שאי אפשר יהיה להשתמש בכתובת הזאת לשליחת מיילים אחרים בשם ירון.
function sendGift_(sheet, head, data) {
  var email = String(data.email || '').trim();
  if (email.length > 120 || !/^[A-Za-z0-9][A-Za-z0-9._%+\-]*@[A-Za-z0-9.\-]+\.[A-Za-z]{2,}$/.test(email)) return 'bad_email';
  var last = sheet.getLastRow();
  if (last < 2 || !data.code) return 'no_code';
  var codes = sheet.getRange(2, head.indexOf('code') + 1, last - 1, 1).getValues();
  for (var i = codes.length - 1; i >= 0; i--) {
    if (String(codes[i][0]) !== String(data.code)) continue;
    var cell = sheet.getRange(i + 2, head.indexOf('email') + 1);
    if (cell.getValue()) return 'already';
    var name = String(sheet.getRange(i + 2, head.indexOf('pattern') + 1).getValue());
    var g = GIFTS[name];
    if (!g) return 'no_pattern';
    var link = GIFT_URL + g.key;
    var wa = WA_URL + encodeURIComponent('היי ירון, עשיתי את המבדק ויצא לי ״' + name + '״. רציתי לשאול אותך משהו.');
    var text = 'הדפוס המרכזי שלך: ' + name + '\n' + g.line + '\n\n' + g.mirror +
      '\n\nלמה זה קורה\n' + g.why +
      '\n\nהמתנה שלך, שלושה כלים בדיוק לזה:\n' + link +
      '\n\n' + g.tease +
      '\n\nלכתוב לי בוואטסאפ: ' + wa + '\nבאינסטגרם: ' + IG_URL + '\nבדיקת התאמה לליווי: ' + FIT_URL + '\n\nירון, בדרך.';
    var html = '<div dir="rtl" style="text-align:right;background:#F7F6F1;color:#3B3A35;font:17px/1.65 Heebo,Arial,sans-serif;padding:28px 18px">' +
      '<div style="max-width:520px;margin:0 auto">' +
      '<p style="margin:0;font-size:15px;color:#5E5D56">הדפוס המרכזי שלך</p>' +
      '<h1 style="margin:0 0 8px;font:900 54px/1.1 Georgia,serif;color:#1F3D2B">' + esc_(name) + '</h1>' +
      '<p style="margin:0 0 18px"><span style="background:#EBCBB0;font:700 23px/1.5 Georgia,serif;color:#1C1B18;padding:2px 6px">' + esc_(g.line) + '</span></p>' +
      '<p style="margin:0 0 20px;font-size:18px;color:#1C1B18">' + esc_(g.mirror) + '</p>' +
      '<div style="border-top:2px solid #1C1B18;padding:16px 0 24px"><b style="font-size:19px;color:#1C1B18">למה זה קורה</b><br>' + esc_(g.why) + '</div>' +
      '<div style="background:#ECE8DD;border:2px solid #1C1B18;padding:24px 20px;text-align:center;margin:0 0 28px">' +
      '<img src="https://baderech.vercel.app/images/gift.png" width="110" height="103" alt="מתנה" style="display:block;margin:0 auto 10px">' +
      '<p style="margin:0 0 16px;font:700 26px/1.3 Georgia,serif;color:#1C1B18">שלושה כלים ל״' + esc_(name) + '״</p>' +
      '<a href="' + link + '" style="display:block;background:#1C1B18;color:#F7F6F1;font-weight:bold;font-size:19px;text-decoration:none;padding:16px">לפתוח את המתנה</a></div>' +
      '<p style="margin:0 0 22px;font:700 20px/1.5 Georgia,serif;color:#1C1B18">' + esc_(g.tease) + '</p>' +
      banner_(wa, '#1F3D2B', '#F7F6F1', 'לכתוב לי בוואטסאפ', 'אני עונה בעצמי.') +
      banner_(IG_URL, '#EBCBB0', '#1C1B18', 'בדרך באינסטגרם', 'שם אני כותב על רגעים כאלה.') +
      banner_(FIT_URL, '#F7F6F1', '#1C1B18', 'בדיקת התאמה לליווי', '7 שאלות, כ-2 דקות.') +
      '<p style="margin:20px 0 0">ירון, בדרך.</p></div></div>';
    MailApp.sendEmail({ to: email, subject: 'המתנה שלך: שלושה כלים ל״' + name + '״', body: text, htmlBody: html, name: 'ירון · בדרך' });
    cell.setValue(email);
    return 'sent';
  }
  return 'no_code';
}

function sheet_() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.setFrozenRows(1);
    return { sheet: sheet, head: HEADERS.slice() };
  }
  var head = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
  HEADERS.forEach(function (h) {
    if (head.indexOf(h) === -1) {
      head.push(h);
      sheet.getRange(1, head.length).setValue(h);
    }
  });
  return { sheet: sheet, head: head };
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var data = JSON.parse(e.postData.contents);
    var s = sheet_();
    var sheet = s.sheet, head = s.head;

    if (data.type === 'quiz_click') {
      // מוסיפים את הלחיצה לשורה עם אותו קוד (מחפשים מהסוף).
      var codeCol = head.indexOf('code') + 1, clickCol = head.indexOf('clicked') + 1;
      var last = sheet.getLastRow();
      if (last > 1 && data.code) {
        var codes = sheet.getRange(2, codeCol, last - 1, 1).getValues();
        for (var i = codes.length - 1; i >= 0; i--) {
          if (String(codes[i][0]) === String(data.code)) {
            var cell = sheet.getRange(i + 2, clickCol);
            var now = String(cell.getValue() || '');
            var list = now ? now.split(', ') : [];
            var action = String(data.action || '').slice(0, 30);
            if (list.indexOf(action) === -1) list.push(action);
            cell.setValue(list.join(', '));
            break;
          }
        }
      }
      return ContentService.createTextOutput('ok');
    }

    if (data.type === 'quiz_gift') {
      return ContentService.createTextOutput(sendGift_(sheet, head, data));
    }

    if (data.type === 'quiz') {
      var row = head.map(function (h) {
        if (h === 'submitted_at') return data.submitted_at ? new Date(data.submitted_at) : new Date();
        return data[h] || '';
      });
      sheet.appendRow(row);
    }
    return ContentService.createTextOutput('ok');
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return ContentService.createTextOutput('baderech quiz: ok');
}
