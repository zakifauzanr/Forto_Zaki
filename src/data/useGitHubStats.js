import { useEffect, useState } from 'react';

const USERNAME = 'zakifauzanr';

async function fetchJson(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Request failed: ${response.status}`);
  return response.json();
}

async function fetchRepos() {
  try {
    return await fetchJson(`https://api.github.com/users/${USERNAME}/repos?per_page=100&sort=pushed`);
  } catch {
    // GitHub's unauthenticated API is rate-limited per visitor IP; ungh mirrors the same repo list.
    const data = await fetchJson(`https://ungh.cc/users/${USERNAME}/repos`);
    return data.repos.map((repo) => ({ pushed_at: repo.pushedAt, fork: false }));
  }
}

export default function useGitHubStats() {
  const year = new Date().getFullYear();
  const [stats, setStats] = useState({
    loading: true,
    contributions: null,
    activeRepos: null,
    publicRepos: null,
  });

  useEffect(() => {
    let cancelled = false;

    Promise.all([
      fetchJson(`https://github-contributions-api.jogruber.de/v4/${USERNAME}?y=${year}`),
      fetchRepos(),
    ])
      .then(([contributionsData, repos]) => {
        if (cancelled) return;
        const contributions = contributionsData?.total?.[year] ?? null;
        const activeRepos = repos.filter((repo) => {
          const pushed = repo.pushed_at || repo.pushedAt;
          return pushed && new Date(pushed).getFullYear() === year && !repo.fork;
        }).length;
        setStats({
          loading: false,
          contributions,
          activeRepos,
          publicRepos: repos.length,
        });
      })
      .catch(() => {
        if (!cancelled) {
          setStats({ loading: false, contributions: null, activeRepos: null, publicRepos: null });
        }
      });

    return () => {
      cancelled = true;
    };
  }, [year]);

  return { ...stats, year };
}
