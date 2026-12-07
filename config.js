// Scoreboard settings.
// databaseURL: the Firebase Realtime Database URL. Leave '' to turn the scoreboard off.
// event: change this for each new event (letters, numbers, dashes). Changing it gives the scoreboard
// and every lane phone a clean start.
window.SWIM_CONFIG = {
  databaseURL: 'https://swimathon-lapcounter-default-rtdb.firebaseio.com',
  event: 'winter-swim-challenge-2026',
  // 2026 event only: the Lane 1 phone was renamed "2b" for the second batch; keep its first batch in Lane 1.
  // { phoneId: { swimmerName: lane } } — display only.
  laneOverrides: {
    dmxc6rdwyaeu500: { Ayla: '1', Jiaan: '1', Josephine: '1', Liberty: '1', Niara: '1' }
  }
};
