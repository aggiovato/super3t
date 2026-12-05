import type { RoomsMessages } from '../../sections/rooms.model';

export const roomsEn: RoomsMessages = {
  title: 'Your rooms',
  back: 'Back',
  open: 'Rooms',
  openCount: (count) => (count === 1 ? 'Your room' : `Your rooms (${count})`),
  empty: 'You have no open rooms.',
  emptyHint: 'To play someone, open a game and choose Online in Settings → Players.',
  loading: 'Checking on them…',
  mine: (when) => `You made it · ${when}`,
  theirs: (when) => `You were invited · ${when}`,
  waiting: 'Waiting for your rival',
  against: (rival) => `Against ${rival}`,
  guest: 'a guest',
  rivalOnline: 'in the room',
  rivalAway: 'away',
  gone: 'This room is gone.',
  unreachable: 'The room could not be reached.',
  score: (yours, theirs) => `${yours}–${theirs}`,
  enter: 'Enter',
  copy: 'Copy invitation',
  copied: 'Copied',
  leave: 'Leave',
  close: 'Delete',
  leaveAsk: (game) => `Leave the ${game} room?`,
  leaveBody:
    'This device forgets your seat and you cannot come back in. The room goes on for your rival.',
  leaveAction: 'Leave the room',
  closeAsk: (game) => `Delete the ${game} room?`,
  closeBody: (rival) =>
    rival
      ? `It closes for both of you: ${rival} can no longer play in it. This cannot be undone.`
      : 'It closes for good: nobody can come in with its link. This cannot be undone.',
  closeAction: 'Delete room',
  cancel: 'Cancel',
  forget: 'Remove',
  closeFailed: 'It could not be deleted. Try again.',
};
