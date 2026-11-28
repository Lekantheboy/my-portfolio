'use strict';

// This example runs in the browser with fictional players. In WhoDeyBall,
// the server checks the version before it writes a pick to the database.
const draft = {
  version: 1,
  picked: new Set(),
};

const captainViews = new Map([['a', 1], ['b', 1]]);
const status = document.querySelector('#draft-status');

function render() {
  const names = [...draft.picked].join(', ') || 'Nobody yet';
  document.querySelector('#draft-summary').textContent =
    `Current draft version: ${draft.version}. Players picked: ${names}.`;
  for (const [captain, version] of captainViews) {
    document.querySelector(`#version-${captain}`).textContent = `Your view: version ${version}`;
  }
}

function makePick(captain) {
  const name = document.querySelector(`#player-${captain}`).value;
  if (captainViews.get(captain) !== draft.version) {
    status.textContent = 'The draft changed since you last saw it. Refresh your view before picking.';
    return;
  }
  if (draft.picked.has(name)) {
    status.textContent = `${name} has already been picked. Choose another player.`;
    return;
  }
  draft.picked.add(name);
  draft.version += 1;
  captainViews.set(captain, draft.version);
  status.textContent = `Picked ${name}.`;
  render();
}

for (const captain of captainViews.keys()) {
  document.querySelector(`#pick-${captain}`).addEventListener('click', () => makePick(captain));
  document.querySelector(`#refresh-${captain}`).addEventListener('click', () => {
    captainViews.set(captain, draft.version);
    status.textContent = 'You’re looking at the latest draft.';
    render();
  });
}
render();
