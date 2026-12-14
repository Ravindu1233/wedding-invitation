const RSVP_EMAIL = "ravindu.dilshan1013@gmail.com";

function doPost(e) {
  try {
    const data = (e && e.parameter) || {};
    if (data.website) return json_({ ok: true });

    const name = String(data.name || "")
      .trim()
      .slice(0, 100);
    const attendance = String(data.attendance || "").trim();
    const allowed = ["Joyfully accepts", "Regretfully declines"];
    if (!name || !allowed.includes(attendance)) {
      return json_({ ok: false, error: "Invalid RSVP details." });
    }

    const subject = "Wedding RSVP: " + name;
    const body = [
      "A guest replied to the wedding invitation.",
      "",
      "Name: " + name,
      "Attendance: " + attendance,
      "Wedding: Sakuni and Ravindu, 11 March 2027",
      "Received: " +
        new Date().toLocaleString("en-LK", { timeZone: "Asia/Colombo" }),
    ].join("\n");

    MailApp.sendEmail(RSVP_EMAIL, subject, body);
    return json_({ ok: true });
  } catch (error) {
    console.error(error);
    return json_({ ok: false, error: "Could not send RSVP email." });
  }
}

function json_(value) {
  return ContentService.createTextOutput(JSON.stringify(value)).setMimeType(
    ContentService.MimeType.JSON,
  );
}
