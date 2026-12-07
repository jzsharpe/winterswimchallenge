// Scoreboard settings.
// databaseURL: the Firebase Realtime Database URL. Leave '' to turn the scoreboard off.
// Each year is its own event ("winter-swim-challenge-2027"). The lane app and scoreboard open the
// current calendar year by default, and have a Year picker for looking back at earlier years.
window.SWIM_CONFIG = {
  databaseURL: 'https://swimathon-lapcounter-default-rtdb.firebaseio.com',
  eventPrefix: 'winter-swim-challenge',
  firstYear: 2026,
  // 2026 event only: the Lane 1 phone was renamed "2b" for the second batch; keep its first batch in Lane 1.
  // { phoneId: { swimmerName: lane } } — display only.
  laneOverrides: {
    dmxc6rdwyaeu500: { Ayla: '1', Jiaan: '1', Josephine: '1', Liberty: '1', Niara: '1' }
  }
};
