import { useQuery } from '@tanstack/vue-query';

export interface GitHubRepo {
  name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  language: string | null;
}

async function fetchRepos(): Promise<GitHubRepo[]> {
  const res = await fetch(
    'https://api.github.com/users/CaioBalieir0/repos?per_page=100&sort=updated',
  );
  if (!res.ok) throw new Error('Failed to fetch GitHub repos');
  return res.json();
}

export function useGitHubRepos() {
  return useQuery({
    queryKey: ['github-repos'],
    queryFn: fetchRepos,
    staleTime: 1000 * 60 * 10,
  });
}
