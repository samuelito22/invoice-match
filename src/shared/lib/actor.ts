import 'server-only';
import { cookies } from 'next/headers';

// No auth: the "Acting as" dropdown picks one of these and stores it in a
// cookie. Audit rows record it as the actor.
export const ACTORS = [
  'Alex Morgan (AP clerk)',
  'Priya Shah (AP clerk)',
  'Sam Lee (Finance manager)',
] as const;

export const ACTOR_COOKIE = 'acting-as';

export const getActor = async (): Promise<string> => {
  const value = (await cookies()).get(ACTOR_COOKIE)?.value;
  return ACTORS.find((a) => a === value) ?? ACTORS[0];
};
