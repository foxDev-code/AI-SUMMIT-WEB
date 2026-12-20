export const address = "15A, Knowledge Park II, Greater Noida, Uttar Pradesh 201310, India";
export const place = "GLA University, Greater Noida Campus";
export const days = ["2027-01-30", "2027-01-31", "2027-02-01"];
export const dates = ["Sat, 30 Jan", "Sun, 31 Jan", "Mon, 1 Feb"];
const instant = (day: number, time: string) => Date.parse(days[day] + "T" + time + ":00+05:30");
export const start = instant(0, "08:00");
export const end = instant(2, "18:30");
export const registrationCloses = Date.parse("2027-01-26T00:00:00+05:30");
export function phase(now: number) {
  return now < start ? "before" : now < end ? "during" : "after";
}
export const tracks = [
  ["AI with Cyber", "Build with AI in a controlled environment. Test only on your own systems or in the test environments provided."],
  ["AI with Cloud", "Bring a cloud-based AI project to the overnight Hackathon. Show where AI fits into the system and demonstrate it to the jury."],
  ["AI with IoT", "Connect AI to a physical device. Only low-voltage devices are allowed in this Hackathon track."],
];
export const faq = [
  ["When and where is the summit?", "30 January to 1 February 2027 at " + place + ". Agentathon check-in starts at 8 am on Saturday. The grand inauguration starts at 10:30 am in Room 403."],
  ["Can I enter both competitions?", "No. Each participant must choose either the Agentathon or the Hackathon and sign a one-event declaration at check-in."],
  ["How do I register my team?", "Apply on Unstop by 11:59 pm IST on 25 January. Agentathon teams need exactly three members. Hackathon teams need two or three members and a Round 1 presentation (PPT). Eligibility details are coming soon."],
  ["When will selected teams hear back?", "Teams will be announced on 28 January. Confirm by noon IST on 29 January for the Agentathon or 30 January for the Hackathon. The Hackathon also has a waiting list."],
  ["What should I bring to check-in?", "Every team member needs a photo ID. Wear your event ID on campus. Only authorised participants can enter competition areas. The last check-in for late teams is 10:15 am on their competition day. No new Hackathon members can be added then."],
  ["What are the fees and refund terms?", "Fee and refund details are coming soon."],
  ["What should we submit?", "Agentathon teams submit a working agent or demo, source code, description and tools used. Hackathon teams submit a GitHub repository link with a README, description and tools used. Code freezes at 11 am on 1 February for the Hackathon. Late submissions are rejected."],
  ["Can we bring a pre-built project?", "Build during the competition. The committee reviews suspected plagiarism and pre-built projects and may disqualify teams."],
  ["Are meals included?", "Hackathon teams receive four meal coupons covering Sunday lunch and dinner and Monday breakfast and lunch. Tea, snacks and overnight refreshments are on the agenda. Agentathon meal details are coming soon."],
  ["Can I stay overnight?", "The Hackathon runs overnight with a supervised rest zone, female volunteers and medical support. Separate accommodation details are coming soon."],
  ["What are the venue rules?", "Keep walkways and exits clear. No heaters or cooking. Do not overload power boards. After dark, leave with others. For support, contact a volunteer or the help desk."],
  ["How do I get there from Delhi NCR?", "Use the campus directions on the Venue page. Shuttle and accessible transport details are coming soon."],
  ["When will I get a certificate?", "The organisers plan to send certificates to all participants and update results on Unstop within one day of the summit."],
  ["How will winners receive prizes?", "Winners complete a details form. The planned payout window is three to five days after the summit, subject to applicable tax."],
  ["Who can I contact?", "Organiser email, phone number and campus support contacts are coming soon."],
];

const hall = "Room 403";
const labs = "Test Centers 1 & 2";
const dining = "Ground floor";
const agentRoom = "Competition rooms coming soon";
const panels = "The moderator introduces the panel, then leads opening remarks, a discussion and 25 minutes of audience Q&A. Bring one question. Closing remarks, felicitation and a vote of thanks follow. Topic, moderator and panelists coming soon.";
const night = "Work on your project in your assigned zone. A supervised rest zone and medical support are available.";

// Public programme only. A missing end time denotes a point in time.
function slot(day: number, id: string, time: string, until: string, programme: string,
  type: string, title: string, room: string, detail: string, tentative = false) {
  const from = instant(day, time);
  const overnight = !!until && until < time;
  const to = until ? instant(day + Number(overnight), until) : from;
  return {day, id, time, until, overnight, from, to, programme, type, title, room, detail, tentative};
}

export const sessions = [
  slot(0, "agent-check-in", "08:00", "10:00", "Agentathon", "Check-in", "Agentathon check-in", agentRoom,
    "All three teammates need photo ID. Sign the one-event declaration and collect your table number. Late check-in ends at 10:15 am."),
  slot(0, "agent-kickoff", "10:20", "10:30", "Agentathon", "Competition", "Agentathon kickoff", hall,
    "The faculty will reveal the problem statement and rules for the 8-hour challenge. The exact submission cutoff is coming soon."),
  slot(0, "inauguration", "10:30", "11:15", "Summit", "Ceremony", "Grand inauguration", hall,
    "Lamp lighting and Saraswati Vandana open the summit. The welcome address, summit film, chief guest address, felicitations, brochure release and National Anthem follow. Chief guest coming soon."),
  slot(0, "panel-1", "11:30", "13:30", "Summit", "Panel", "Panel discussion 1", hall, panels),
  slot(0, "lecture", "14:30", "16:30", "Summit", "Lecture", "Guest lecture and Q&A", hall,
    "The lecture runs in two parts of 45 and 35 minutes. Submit a question by QR or card during the ten-minute break. The audience Q&A lasts 15 minutes, followed by felicitation. Speaker and topic coming soon."),
  slot(0, "agent-judging", "15:30", "17:30", "Agentathon", "Judging", "Agentathon judging", agentRoom,
    "Allow about 2½ minutes per team to show your working agent. Final judging and code-freeze timings are pending confirmation.", true),
  slot(0, "saturday-tea", "16:15", "17:15", "Summit", "Food", "Snacks and tea", "3rd floor", "Afternoon refreshments for summit attendees."),
  slot(0, "agent-prizes", "17:45", "18:30", "Agentathon", "Ceremony", "Agentathon results and prizes", hall,
    "The top three teams receive prizes. Follow the volunteers into the hall in batches. The ceremony time is provisional.", true),

  slot(1, "hack-check-in", "08:00", "09:30", "Hackathon", "Check-in", "Hackathon check-in", labs,
    "Bring photo ID for every team member. Collect your event IDs, kit, four meal coupons and theme zone assignment. Sign the one-event declaration. Late teams accepted until 10:15 am with no new members."),
  slot(1, "hack-opening", "09:30", "10:00", "Hackathon", "Ceremony", "Hackathon opening", hall, "Meet the organisers before the 30-hour Hackathon begins."),
  slot(1, "hack-start", "10:00", "", "Hackathon", "Competition", "Hackathon starts", labs + " and Room 403",
    "Start building in AI with Cyber, AI with Cloud or AI with IoT. Coding stops at 11 am on Monday. The 30-hour format includes judging."),
  slot(1, "review", "10:30", "12:30", "Hackathon", "Review", "First project review", labs,
    "The core team and faculty spend about five minutes with each team. Everyone continues after feedback."),
  slot(1, "sunday-lunch", "12:00", "13:00", "Hackathon", "Food", "Lunch · Meal 1 of 4", labs, "Use your first Hackathon meal coupon."),
  slot(1, "student-lunch", "13:00", "14:00", "Summit", "Food", "Student and faculty lunch", dining, "Lunch for students, coordinators and faculty."),
  slot(1, "mentoring", "14:30", "18:00", "Hackathon", "Review", "Scored mentor round", labs + " and Rooms 401, 402, 405",
    "Three jury members review your project and give feedback. This round and the final evaluation carry equal weight. The scoring scale is pending confirmation."),
  slot(1, "sunday-tea", "16:30", "17:00", "Hackathon", "Food", "Evening snacks and tea", dining, "Refreshments for students and jury members."),
  slot(1, "checkpoint", "18:00", "20:00", "Hackathon", "Competition", "Evening build", labs, "Continue building. Checkpoint 1 is at 6:30 pm."),
  slot(1, "dinner", "20:00", "21:00", "Hackathon", "Food", "Dinner · Meal 2 of 4", dining, "Use your second Hackathon meal coupon."),
  slot(1, "night-build", "21:00", "23:00", "Hackathon", "Competition", "Night build", labs, night),
  slot(1, "midnight", "23:00", "00:30", "Hackathon", "Food", "Midnight break and cultural activity", hall, "Tea and coffee in the main hall. The break continues into Monday."),

  slot(2, "overnight", "00:00", "04:30", "Hackathon", "Competition", "Overnight build", labs, night),
  slot(2, "tea", "03:00", "03:30", "Hackathon", "Food", "3 am tea and coffee", hall, "Take a break in the main hall."),
  slot(2, "breakfast", "07:30", "08:30", "Hackathon", "Food", "Breakfast · Meal 3 of 4", dining, "Use your third Hackathon meal coupon."),
  slot(2, "morning-build", "08:30", "11:00", "Hackathon", "Competition", "Final build session", labs, "Finish your demo and prepare the GitHub repository before code freeze."),
  slot(2, "panel-2", "10:00", "12:00", "Summit", "Panel", "Panel discussion 2", hall, panels),
  slot(2, "code-freeze", "11:00", "12:00", "Hackathon", "Competition", "Code freeze and GitHub submission", labs,
    "Stop coding at 11 am. Submit your repository link, README, project description and tools used. Late submissions are rejected."),
  slot(2, "monday-lunch", "12:00", "13:00", "Hackathon", "Food", "Lunch · Meal 4 of 4", labs, "Use your final Hackathon meal coupon."),
  slot(2, "student-lunch-2", "12:30", "13:15", "Summit", "Food", "Student lunch", dining, "Lunch for students and coordinators."),
  slot(2, "final", "14:00", "17:30", "Hackathon", "Judging", "Final evaluation", labs,
    "Three zones, five jury members per zone. Each team gets three minutes to demo and two minutes for questions. The end time is pending confirmation.", true),
  slot(2, "high-tea", "15:30", "16:00", "Hackathon", "Food", "High tea", dining, "Refreshments during jury deliberations."),
  slot(2, "hack-prizes", "17:00", "18:00", "Hackathon", "Ceremony", "Hackathon results and prizes", hall,
    "The jury announces the winners. The final start time and whether prizes are awarded overall or by theme are pending confirmation.", true),
  slot(2, "closing", "18:00", "18:30", "Summit", "Ceremony", "Vote of thanks and closing", hall, "The 2nd Global AI Summit closes at 6:30 pm IST."),
];

export function calendar(s: (typeof sessions)[number]) {
  const stamp = (n: number) =>
    new Date(n).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
  const title = (s.tentative ? "[Provisional] " : "") + s.title;
  const location = s.room + ", " + place;
  const range = stamp(s.from) + "/" + stamp(s.to);
  const escape = (v: string) =>
    v.replace(/[\\;,]/g, "\\$&").replace(/\r?\n/g, "\\n");
  const file = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//GLA//2nd Global AI Summit 2027//EN",
    "BEGIN:VEVENT",
    "UID:" + s.id + "@summit2.gla.ac.in",
    "DTSTAMP:" + stamp(Date.now()),
    "DTSTART:" + stamp(s.from),
    ...(s.until ? ["DTEND:" + stamp(s.to)] : []),
    ...(s.tentative ? ["STATUS:TENTATIVE"] : []),
    "SUMMARY:" + escape(title),
    "LOCATION:" + escape(location),
    "END:VEVENT",
    "END:VCALENDAR",
    "",
  ].map(line => line.replace(/(.{70})(?=.)/gu, "$1\r\n ")).join("\r\n");
  return {
    ics: "data:text/calendar;charset=utf-8," + encodeURIComponent(file),
    google:
      "https://calendar.google.com/calendar/render?" +
      new URLSearchParams({
        action: "TEMPLATE",
        text: title,
        dates: range,
        location,
      }),
  };
}
