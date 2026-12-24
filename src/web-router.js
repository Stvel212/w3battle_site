import {accountProfileRoute} from './web-account-profile.js';
import {profileSocialRoute} from './web-profile-social.js';
import {personalIgnoreRoute} from './web-personal-ignore.js';
import {communityRoute} from './web-community.js';
import {storeRoute} from './web-store.js';
import {winterDropRoute} from './web-winter-drop.js';
import { authRoute, getWebUser } from './web-auth.js';
import { chatRoute } from './web-chat.js';
import { adminRoute } from './web-admin.js';
import { forumRoute } from './web-forum.js';
import { tournamentRoute } from './web-tournament.js';
import { seasonRoute } from './web-season.js';
import { seasonRewardsRoute } from './season-rewards.js';
import { streamsRoute } from './web-streams.js';
import { tierListRoute } from './web-tier-lists.js';
import { raceBuildRoute } from './web-race-builds.js';
import { balanceRoute } from './web-balance.js';
import { devBoardRoute } from './web-devboard.js';
import { notifyRoute } from './web-notify.js';
import { discordRoute } from './web-discord-link.js';
import { mapRoute } from './web-map.js';
import { hostBotAdmin } from './host-bot-maps.js';
import { moderationRoute } from './web-moderation.js';
import { assertMutation, gameFrom, json } from './web-common.js';
import { publicWebRoute } from './web-public.js';
import { trelloHook } from './web-trello.js';

export async function webRoute(request, env, db, url, execution) {
  const publicResponse = await publicWebRoute(request, env, db, url, execution);
  if (publicResponse) return publicResponse;
  if (url.pathname.startsWith('/auth/discord/')) return discordRoute(request, env, db, url);
  if (url.pathname.startsWith('/auth/')) return authRoute(request, env, db, url);
  // Trello's calls for the balance board, signed with the key's secret instead of a session.
  if (url.pathname === '/trello/hook') return trelloHook(request, env, db, url);
  const area = url.pathname.split('/')[1];
  if (!['store', 'community', 'profile-social', 'winter-drop', 'chat', 'forum', 'admin', 'tournaments', 'season', 'streams', 'tierlists', 'racebuilds', 'balancevotes', 'devboard', 'notify', 'account-profile', 'map', 'moderation'].includes(area)) return null;
  if (!['GET', 'HEAD'].includes(request.method)) assertMutation(request);
  const game = gameFrom(url, { global: ['chat', 'forum', 'admin'].includes(area) });
  const ctx = { request, env, db, url, execution, game, now: Date.now(), user: await getWebUser(request, env, db) };
  const hostMap = await hostBotAdmin(ctx);
  if (hostMap) return hostMap;
  // The feature owners handle their administrative routes before the general admin router.
  for (const route of [storeRoute, communityRoute, personalIgnoreRoute, profileSocialRoute, winterDropRoute, accountProfileRoute, mapRoute, moderationRoute, tierListRoute, raceBuildRoute, balanceRoute, devBoardRoute, notifyRoute, streamsRoute, seasonRoute, tournamentRoute, forumRoute, chatRoute, seasonRewardsRoute, adminRoute]) {
    const response = await route(ctx);
    if (response) return response;
  }
  return json({ error: 'not_found' }, 404);
}
