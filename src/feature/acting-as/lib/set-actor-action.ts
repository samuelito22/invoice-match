'use server';

import { revalidatePath } from 'next/cache';
import { cookies } from 'next/headers';

import { ACTOR_COOKIE, ACTORS } from '@/shared/lib/actor';

export const setActorAction = async (actor: string) => {
  if (!ACTORS.some((a) => a === actor)) return;
  (await cookies()).set(ACTOR_COOKIE, actor, { path: '/', sameSite: 'lax' });
  revalidatePath('/', 'layout');
};
