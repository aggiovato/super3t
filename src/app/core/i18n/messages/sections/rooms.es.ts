import type { RoomsMessages } from '../../sections/rooms.model';

export const roomsEs: RoomsMessages = {
  title: 'Tus salas',
  back: 'Volver',
  open: 'Salas',
  openCount: (count) => (count === 1 ? 'Tu sala' : `Tus salas (${count})`),
  empty: 'No tienes salas abiertas.',
  emptyHint: 'Para jugar con alguien, abre un juego y elige Online en Ajustes → Jugadores.',
  loading: 'Mirando cómo van…',
  mine: (when) => `La creaste tú · ${when}`,
  theirs: (when) => `Te invitaron · ${when}`,
  waiting: 'Esperando a tu rival',
  against: (rival) => `Contra ${rival}`,
  guest: 'un invitado',
  rivalOnline: 'en la sala',
  rivalAway: 'fuera',
  gone: 'Esta sala ya no existe.',
  unreachable: 'No se pudo consultar la sala.',
  score: (yours, theirs) => `${yours}–${theirs}`,
  enter: 'Entrar',
  copy: 'Copiar invitación',
  copied: 'Copiada',
  leave: 'Salir',
  close: 'Eliminar',
  leaveAsk: (game) => `¿Salir de la sala de ${game}?`,
  leaveBody:
    'Este dispositivo olvida tu asiento y no podrás volver a entrar. La sala sigue para tu rival.',
  leaveAction: 'Salir de la sala',
  closeAsk: (game) => `¿Eliminar la sala de ${game}?`,
  closeBody: (rival) =>
    rival
      ? `Se cierra para los dos: ${rival} ya no podrá jugar en ella. No se puede deshacer.`
      : 'Se cierra para siempre: nadie podrá entrar con su enlace. No se puede deshacer.',
  closeAction: 'Eliminar sala',
  cancel: 'Cancelar',
  forget: 'Quitar',
  closeFailed: 'No se pudo eliminar. Prueba otra vez.',
};
