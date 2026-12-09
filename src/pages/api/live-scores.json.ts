import type { APIRoute } from 'astro';

export const prerender = false;

export interface MatchItem {
  id: string;
  league: string;
  status: string;
  isLive: boolean;
  minute: string;
  startDate?: string;
  homeTeam: {
    name: string;
    logo: string;
    score: string;
  };
  awayTeam: {
    name: string;
    logo: string;
    score: string;
  };
}

export const FALLBACK_MATCHES: MatchItem[] = [
  {
    id: 'bg-1',
    league: 'Първа лига (efbet Лига)',
    status: "68'",
    isLive: true,
    minute: "68'",
    homeTeam: {
      name: 'Левски София',
      logo: 'https://r2.thesportsdb.com/images/media/team/badge/35h0b31582628027.png',
      score: '2',
    },
    awayTeam: {
      name: 'ЦСКА София',
      logo: 'https://r2.thesportsdb.com/images/media/team/badge/1v2x5z1582628036.png',
      score: '1',
    },
  },
  {
    id: 'bg-2',
    league: 'Първа лига (efbet Лига)',
    status: "54'",
    isLive: true,
    minute: "54'",
    homeTeam: {
      name: 'Лудогорец',
      logo: 'https://r2.thesportsdb.com/images/media/team/badge/q9k81p1582628019.png',
      score: '3',
    },
    awayTeam: {
      name: 'Ботев Пловдив',
      logo: 'https://r2.thesportsdb.com/images/media/team/badge/5f3k6d1582628048.png',
      score: '1',
    },
  },
  {
    id: 'bg-3',
    league: 'Първа лига (efbet Лига)',
    status: 'FT',
    isLive: false,
    minute: 'FT',
    homeTeam: {
      name: 'Черно море',
      logo: 'https://r2.thesportsdb.com/images/media/team/badge/y0g7d71582628056.png',
      score: '2',
    },
    awayTeam: {
      name: 'Локомотив Пловдив',
      logo: 'https://r2.thesportsdb.com/images/media/team/badge/5x3t5g1582628065.png',
      score: '0',
    },
  },
  {
    id: 'ucl-1',
    league: 'Шампионска лига',
    status: "77'",
    isLive: true,
    minute: "77'",
    homeTeam: {
      name: 'Real Madrid',
      logo: 'https://a.espncdn.com/i/teamlogos/soccer/500/86.png',
      score: '2',
    },
    awayTeam: {
      name: 'Bayern Munich',
      logo: 'https://a.espncdn.com/i/teamlogos/soccer/500/132.png',
      score: '2',
    },
  },
  {
    id: 'ucl-2',
    league: 'Шампионска лига',
    status: '21:45',
    isLive: false,
    minute: '21:45',
    homeTeam: {
      name: 'Arsenal',
      logo: 'https://a.espncdn.com/i/teamlogos/soccer/500/359.png',
      score: '-',
    },
    awayTeam: {
      name: 'Inter Milan',
      logo: 'https://a.espncdn.com/i/teamlogos/soccer/500/110.png',
      score: '-',
    },
  },
  {
    id: 'ucl-3',
    league: 'Шампионска лига',
    status: 'FT',
    isLive: false,
    minute: 'FT',
    homeTeam: {
      name: 'Barcelona',
      logo: 'https://a.espncdn.com/i/teamlogos/soccer/500/83.png',
      score: '3',
    },
    awayTeam: {
      name: 'Liverpool',
      logo: 'https://a.espncdn.com/i/teamlogos/soccer/500/364.png',
      score: '1',
    },
  },
];

export async function fetchLiveMatches(): Promise<{ matches: MatchItem[]; source: string }> {
  const combined: MatchItem[] = [];

  try {
    // 1. Fetch Bulgarian First League (TheSportsDB idLeague 4626) + UEFA Champions League (ESPN)
    const [bgNextRes, bgPastRes, uclRes] = await Promise.allSettled([
      fetch('https://www.thesportsdb.com/api/v1/json/123/eventsnextleague.php?id=4626', {
        headers: { Accept: 'application/json' },
      }),
      fetch('https://www.thesportsdb.com/api/v1/json/123/eventspastleague.php?id=4626', {
        headers: { Accept: 'application/json' },
      }),
      fetch('https://site.api.espn.com/apis/site/v2/sports/soccer/uefa.champions/scoreboard', {
        headers: { Accept: 'application/json' },
      }),
    ]);

    if (bgPastRes.status === 'fulfilled' && bgPastRes.value.ok) {
      const data = await bgPastRes.value.json();
      const events = Array.isArray(data?.events) ? data.events.slice(0, 3) : [];
      for (const evt of events) {
        combined.push({
          id: `tsdb-past-${evt.idEvent}`,
          league: 'Първа лига (efbet Лига)',
          status: evt.strStatus === 'Match Finished' ? 'FT' : evt.strStatus || 'FT',
          isLive: false,
          minute: 'FT',
          startDate: evt.strTimestamp || evt.dateEvent,
          homeTeam: {
            name: evt.strHomeTeam || 'Домакин',
            logo: evt.strHomeTeamBadge || '/favicon.svg',
            score: evt.intHomeScore ?? '0',
          },
          awayTeam: {
            name: evt.strAwayTeam || 'Гост',
            logo: evt.strAwayTeamBadge || '/favicon.svg',
            score: evt.intAwayScore ?? '0',
          },
        });
      }
    }

    if (bgNextRes.status === 'fulfilled' && bgNextRes.value.ok) {
      const data = await bgNextRes.value.json();
      const events = Array.isArray(data?.events) ? data.events.slice(0, 3) : [];
      for (const evt of events) {
        const timeStr = evt.strTime ? String(evt.strTime).slice(0, 5) : 'Скоро';
        combined.push({
          id: `tsdb-next-${evt.idEvent}`,
          league: 'Първа лига (efbet Лига)',
          status: timeStr,
          isLive: false,
          minute: timeStr,
          startDate: evt.strTimestamp || evt.dateEvent,
          homeTeam: {
            name: evt.strHomeTeam || 'Домакин',
            logo: evt.strHomeTeamBadge || '/favicon.svg',
            score: evt.intHomeScore ?? '-',
          },
          awayTeam: {
            name: evt.strAwayTeam || 'Гост',
            logo: evt.strAwayTeamBadge || '/favicon.svg',
            score: evt.intAwayScore ?? '-',
          },
        });
      }
    }

    if (uclRes.status === 'fulfilled' && uclRes.value.ok) {
      const data = await uclRes.value.json();
      const events = Array.isArray(data?.events) ? data.events.slice(0, 6) : [];
      for (const evt of events) {
        const comp = evt.competitions?.[0];
        const home = comp?.competitors?.find((c: any) => c.homeAway === 'home');
        const away = comp?.competitors?.find((c: any) => c.homeAway === 'away');
        const state = evt.status?.type?.state;
        const isLive = state === 'in';
        const shortDetail = evt.status?.type?.shortDetail || (isLive ? 'LIVE' : 'FT');
        combined.push({
          id: `espn-${evt.id}`,
          league: 'Шампионска лига',
          status: isLive ? evt.status?.displayClock || 'LIVE' : shortDetail,
          isLive,
          minute: evt.status?.displayClock || shortDetail,
          startDate: evt.date,
          homeTeam: {
            name: home?.team?.shortDisplayName || home?.team?.name || 'Home',
            logo: home?.team?.logo || '/favicon.svg',
            score: state === 'pre' ? '-' : (home?.score ?? '0'),
          },
          awayTeam: {
            name: away?.team?.shortDisplayName || away?.team?.name || 'Away',
            logo: away?.team?.logo || '/favicon.svg',
            score: state === 'pre' ? '-' : (away?.score ?? '0'),
          },
        });
      }
    }

    if (combined.length > 0) {
      return { matches: combined.slice(0, 10), source: 'live' };
    }
  } catch (err) {
    console.error('Live score fetch failed, using cached Bulgarian & UCL fixtures', err);
  }

  return { matches: FALLBACK_MATCHES, source: 'cached' };
}

export const GET: APIRoute = async () => {
  const result = await fetchLiveMatches();
  return new Response(JSON.stringify(result), {
    status: 200,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=30, s-maxage=60, stale-while-revalidate=120',
    },
  });
};
