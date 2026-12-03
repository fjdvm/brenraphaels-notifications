import type { Env } from '../config';
import type { Role } from './schemas';

/** Attaches a connection to a Ticket's room. */
export function connectToRoom(
  env: Env,
  ticketId: string,
  who: { userId: string; role: Role },
  request: Request,
) {
  const room = env.CONVERSATION_ROOM.get(
    env.CONVERSATION_ROOM.idFromName(ticketId),
  );
  const url = new URL('http://room/connect');
  url.searchParams.set('userId', who.userId);
  url.searchParams.set('role', who.role);
  return room.fetch(new Request(url, request));
}

/** Relays an AI auto-reply, already saved by the storefront, to everyone in the Ticket's room. */
export function postToRoom(
  env: Env,
  ticketId: string,
  message: { id: string; text: string },
) {
  const room = env.CONVERSATION_ROOM.get(
    env.CONVERSATION_ROOM.idFromName(ticketId),
  );
  return room.fetch('http://room/post', {
    method: 'POST',
    body: JSON.stringify(message),
  });
}
