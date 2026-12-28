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
// אותם כלים כמו ב-quiz/quiz.js. אם משנים שם, לשנות גם כאן.
var GIFTS = {
  "הפחד": {
    "key": "fear",
    "tease": "השבוע תגלה שה״לא״ קטן ממה שחשבת. מה שלא תגלה לבד: למה הגוף עדיין קופא ברגע האמת, גם כשהראש כבר יודע. את זה רואים רק מהצד.",
    "line": "אתה יודע מה להגיד. אתה פשוט לא אומר.",
    "tools": [
      [
        "תקטין את ה״לא״",
        "לפני שאתה ניגש, תשאל את עצמך: מה הכי גרוע שיקרה בעשר השניות הבאות? כמעט תמיד התשובה היא ״היא תגיד לא תודה״. זה הכול.",
        "תכתוב את זה לעצמך פעם אחת. ״לא תודה״ נראה הרבה פחות מפחיד על נייר."
      ],
      [
        "תחליט מראש, לא ברגע",
        "הוויכוח בראש קורה כי אתה מחליט בזמן אמת. תקבע כלל לפני שאתה יוצא מהבית, ואז רק תבצע.",
        "״אם יש קשר עין פעמיים, אני אומר משפט אחד.״"
      ],
      [
        "המשפט הראשון לא צריך להיות חכם",
        "מה שעוצר אותך הוא לא המילים, זה הצעד. תגיד את מה שאתה רואה, והשיחה תמשיך מעצמה או שלא.",
        "״ראיתי את הספר שלך. שווה לקרוא?״"
      ]
    ]
  },
  "הכלים": {
    "key": "tools",
    "tease": "הכלים פותחים שיחה. השלב הבא הוא לקרוא אותה: לדעת אם היא מעוניינת, ומתי לקחת את זה הלאה. את זה לומדים מול אנשים אמיתיים, לא מטקסט.",
    "line": "אתה רוצה. אתה פשוט לא יודע איך.",
    "tools": [
      [
        "הערה, לא שאלה",
        "שאלות כמו ״מה את עושה בחיים?״ מרגישות כמו ראיון. הערה על מה שקורה עכשיו פותחת שיחה אמיתית.",
        "״יש פה יותר אנשים שמחכים לקפה מאשר כאלה ששותים אותו.״"
      ],
      [
        "שאלה עם דעה",
        "תן לה משהו לענות עליו. ניחוש קטן עליה, שהיא יכולה לתקן, מעניין יותר משאלה פתוחה.",
        "״את נראית כמו מישהי שמזמינה תמיד אותו דבר. נכון?״"
      ],
      [
        "חוט אחד",
        "כשהיא עונה, אל תחפש נושא חדש. תיקח מילה אחת ממה שהיא אמרה, ותמשיך ממנה.",
        "היא: ״חזרתי עכשיו מטיול.״ אתה: ״טיול כזה שנחים בו, או כזה שצריך חופש ממנו?״"
      ]
    ]
  },
  "ההצגה": {
    "key": "show",
    "tease": "כשמפסיקים להופיע, נשארת שאלה: מי אתה כשאתה לא מנסה להרשים? זה החלק המעניין באמת, והוא לא נגמר בשבוע.",
    "line": "אתה שם. אבל עסוק בלהיראות טוב.",
    "tools": [
      [
        "מתעניין, לא מרשים",
        "תשאל משהו שאתה באמת רוצה לדעת עליה. לא כדי להיראות מתעניין, אלא כי זה מעניין אותך.",
        "״מה גרם לך לבחור דווקא בזה?״"
      ],
      [
        "בלי הסיפור שתמיד עובד",
        "לכל אחד יש סיפור או בדיחה שהוא שולף. תוותר עליהם פעם אחת, ותראה מה קורה כשאין לך מה להופיע איתו.",
        "במקום הסיפור: ״אין לי מושג מה להגיד עכשיו, וזה די מצחיק.״"
      ],
      [
        "תודה בשטות קטנה",
        "משהו קטן ולא מושלם עליך מוריד את הלחץ משניכם. זה הופך את השיחה לשיחה, ולא להופעה.",
        "״אני גרוע בדיוק בזה.״"
      ]
    ]
  },
  "החשבון": {
    "key": "ledger",
    "tease": "להגיד מה אתה רוצה זה רק ההתחלה. השאלה הגדולה יותר היא למה בכלל למדת שקרבה צריך להרוויח.",
    "line": "אתה נחמד. ומחכה שזה ישתלם.",
    "tools": [
      [
        "תגיד מה אתה רוצה",
        "משפט אחד ישיר שווה יותר מעשר טובות. הוא מסוכן יותר, וזה בדיוק מה שהופך אותו לאמיתי.",
        "״אני נהנה לדבר איתך. בא לי לראות אותך שוב.״"
      ],
      [
        "טובה בלי חשבון",
        "לפני שאתה עושה משהו בשבילה, תשאל: הייתי עושה את זה גם אם זה לא יוביל לשום דבר? אם לא, תוותר עליו או תגיד מה אתה רוצה.",
        "״אני מסיע אותך כי בא לי, לא כי אני מצפה למשהו.״ ואם זה לא נכון, אל תסיע."
      ],
      [
        "לא להסכים פעם אחת",
        "דעה אמיתית, בנימוס. ״לא מסכים״ לא מרחיק, הוא מראה שיש פה מישהו.",
        "״האמת? הסרט הזה שעמם אותי.״"
      ]
    ]
  }
};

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
    var wa = WA_URL + encodeURIComponent('היי ירון, קיבלתי את הכלים ל״' + name + '״. תשלח לי את שבעת הימים?');
    var text = 'הדפוס המרכזי שלך: ' + name + '\n' + g.line + '\n\n' +
      g.tools.map(function (t, k) { return (k + 1) + '. ' + t[0] + '\n' + t[1] + '\n' + t[2]; }).join('\n\n') +
      '\n\nתתחיל מאחד. השבוע.\n\n---\n' + g.tease +
      '\n\nיש לזה המשך: שבעה ימים בשטח, משימה קטנה אחת ביום, בדיוק לדפוס שלך. תכתוב לי ואשלח לך:\n' + wa +
      '\n\nבאינסטגרם אני כותב על רגעים כאלה: ' + IG_URL +
      '\nלבדוק אם הליווי מתאים לך: ' + FIT_URL +
      '\nהמתנה באתר: ' + link + '\n\nירון, בדרך.';
    var html = '<div dir="rtl" style="text-align:right;background:#F7F6F1;color:#3B3A35;font:17px/1.65 Heebo,Arial,sans-serif;padding:28px 20px">' +
      '<div style="max-width:520px;margin:0 auto">' +
      '<p style="margin:0;font-size:14px;color:#5E5D56">הדפוס המרכזי שלך: ' + esc_(name) + '</p>' +
      '<h1 style="margin:6px 0 20px;font:700 26px/1.25 Georgia,serif;color:#1C1B18">' + esc_(g.line) + '</h1>' +
      g.tools.map(function (t, k) {
        return '<div style="border-top:1px solid #D8D5CB;padding:16px 0"><b style="color:#1C1B18">' + (k + 1) + '. ' + esc_(t[0]) + '</b><br>' +
          esc_(t[1]) + '<p style="margin:10px 0 0;background:#EFEDE6;padding:10px 12px;color:#1C1B18">' + esc_(t[2]) + '</p></div>';
      }).join('') +
      '<p style="border-top:2px solid #1C1B18;padding-top:16px;color:#1C1B18"><b>תתחיל מאחד. השבוע.</b></p>' +
      '<div style="background:#1F3D2B;color:#F7F6F1;padding:26px 22px;margin:24px 0">' +
      '<p style="margin:0 0 18px;font:700 20px/1.5 Georgia,serif;color:#F7F6F1">' + esc_(g.tease) + '</p>' +
      '<p style="margin:0 0 18px;color:#F7F6F1"><b>יש לזה המשך:</b> שבעה ימים בשטח, משימה קטנה אחת ביום, בדיוק לדפוס שלך. תכתוב לי ואשלח לך.</p>' +
      '<a href="' + wa + '" style="display:block;background:#F7F6F1;color:#1C1B18;font-weight:bold;font-size:18px;text-align:center;text-decoration:none;padding:16px">לקבל את שבעת הימים בוואטסאפ</a></div>' +
      '<p style="margin:0 0 10px">באינסטגרם אני כותב על רגעים כאלה: <a href="' + IG_URL + '" style="color:#1F3D2B;font-weight:bold"><bdi dir="ltr">baderech_</bdi></a></p>' +
      '<p style="margin:0 0 10px">רוצה לבדוק אם הליווי מתאים לך? <a href="' + FIT_URL + '" style="color:#1F3D2B;font-weight:bold">לבדיקת התאמה</a></p>' +
      '<p style="margin:0 0 22px">לשמור לאחר כך: <a href="' + link + '" style="color:#1F3D2B">המתנה באתר</a></p>' +
      '<p style="margin:0">ירון, בדרך.</p></div></div>';
    MailApp.sendEmail({ to: email, subject: 'שלושה כלים ל״' + name + '״', body: text, htmlBody: html, name: 'ירון · בדרך' });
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
