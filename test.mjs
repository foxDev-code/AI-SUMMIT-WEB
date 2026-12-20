import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
import { phase, start, end, sessions, calendar, days, registrationCloses, tracks } from "./src/event.ts";
assert.equal(phase(start - 1), "before");
assert.equal(phase(start), "during");
assert.equal(phase(end - 1), "during");
assert.equal(phase(end), "after");
assert.equal(new Date(start).toISOString(), "2027-01-30T02:30:00.000Z");
assert.equal(new Date(end).toISOString(), "2027-02-01T13:00:00.000Z");
assert.equal(new Date(registrationCloses).toISOString(), "2027-01-25T18:30:00.000Z");
assert.deepEqual(tracks.map(t => t[0]), ["AI with Cyber", "AI with Cloud", "AI with IoT"]);
assert.deepEqual(days.map((_, i) => sessions.filter(s => s.day === i).length), [8, 12, 12]);
assert.equal(new Set(sessions.map(s => s.id)).size, sessions.length);
for (const [i,s] of sessions.entries()) {
  assert.ok(s.from >= start && s.to <= end && (s.until ? s.from < s.to : s.from === s.to));
  if (i) assert.ok(s.from >= sessions[i-1].from);
  const {ics, google} = calendar(s);
  const entry = decodeURIComponent(ics).replace(/\r\n /g, "");
  assert.match(entry, /^DTSTAMP:\d{8}T\d{6}Z\r?$/m);
  assert.match(entry, /^DTSTART:\d{8}T\d{6}Z\r?$/m);
  assert.equal(new URL(google).searchParams.get("dates").split("/")[0], entry.match(/DTSTART:(\S+)/)[1]);
  assert.equal(entry.includes("STATUS:TENTATIVE"), s.tentative);
  assert.equal(entry.includes("DTEND:"), !!s.until);
  assert.ok(new URL(google).searchParams.get("location").includes(s.room));
  assert.ok(!entry.includes("Sample"));
}
const midnight = sessions.find(s => s.id === "midnight");
assert.equal(midnight.to - midnight.from, 90 * 60000);
assert.match(decodeURIComponent(calendar(midnight).ics), /DTEND:20270131T190000Z/);
assert.equal(new Date(sessions.find(s => s.id === "code-freeze").from).toISOString(), "2027-02-01T05:30:00.000Z");

// Animation bindings must survive model re-exports.
for (const [name, parts] of [
  ["scout", ["arm0","arm1","head_visor","eye_left","eye_right"]],
  ["chip", ["upper","middle","board","bottom"]]
]) {
  const glb = readFileSync(new URL("./public/models/" + name + ".glb", import.meta.url));
  const {nodes} = JSON.parse(glb.toString("utf8",20,20+glb.readUInt32LE(12)));
  for (const part of parts) assert.ok(nodes.some(n=>n.name === part || n.name.startsWith(part + "_")), name + " missing " + part);
}
