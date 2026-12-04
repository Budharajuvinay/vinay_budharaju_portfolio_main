import { useEffect, useMemo, useState } from 'react';
import { Calendar, ExternalLink, GitBranch, Github, Star, Users } from 'lucide-react';
import { profileData } from '../data/portfolioData.js';

const LEVEL_COLORS = [
  'rgba(148, 163, 184, 0.22)',
  'rgba(99, 102, 241, 0.4)',
  'rgba(99, 102, 241, 0.68)',
  'rgba(8, 145, 178, 0.72)',
  '#06b6d4',
];

function groupIntoWeeks(contributions) {
  if (!Array.isArray(contributions) || contributions.length === 0) return [];
  const weeks = [];
  let currentWeek = [];

  contributions.forEach((day, index) => {
    const dayOfWeek = new Date(day.date).getDay();
    if (index === 0 && dayOfWeek > 0) {
      for (let i = 0; i < dayOfWeek; i += 1) {
        currentWeek.push(null);
      }
    }
    currentWeek.push(day);
    if (currentWeek.length === 7) {
      weeks.push(currentWeek);
      currentWeek = [];
    }
  });

  if (currentWeek.length > 0) {
    while (currentWeek.length < 7) {
      currentWeek.push(null);
    }
    weeks.push(currentWeek);
  }
  return weeks;
}

export default function GitHubActivity() {
  const username = profileData.githubUsername;
  const [statsState, setStatsState] = useState({
    loading: true,
    error: false,
    profile: null,
    totalStars: 0,
    topLanguages: [],
  });
  const [calendarState, setCalendarState] = useState({
    loading: true,
    error: false,
    total: 0,
    contributions: [],
  });
  const [hoveredDay, setHoveredDay] = useState(null);

  useEffect(() => {
    let cancelled = false;

    async function loadGitHubStats() {
      try {
        const [userRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${username}`),
          fetch(`https://api.github.com/users/${username}/repos?per_page=100`),
        ]);

        if (!userRes.ok) throw new Error('GitHub user fetch failed');
        const userJson = await userRes.json();
        const reposJson = reposRes.ok ? await reposRes.json() : [];

        const totalStars = Array.isArray(reposJson)
          ? reposJson.reduce((acc, repo) => acc + (repo.stargazers_count || 0), 0)
          : 0;

        const langCounts = {};
        if (Array.isArray(reposJson)) {
          reposJson.forEach((repo) => {
            if (repo.language) {
              langCounts[repo.language] = (langCounts[repo.language] || 0) + 1;
            }
          });
        }
        const topLanguages = Object.entries(langCounts)
          .sort((a, b) => b[1] - a[1])
          .slice(0, 4)
          .map(([lang, count]) => ({ lang, count }));

        if (!cancelled) {
          setStatsState({
            loading: false,
            error: false,
            profile: userJson,
            totalStars,
            topLanguages,
          });
        }
      } catch {
        if (!cancelled) {
          setStatsState((prev) => ({ ...prev, loading: false, error: true }));
        }
      }
    }

    async function loadGitHubCalendar() {
      try {
        const res = await fetch(
          `https://github-contributions-api.jogruber.de/v4/${username}?y=last`
        );
        if (!res.ok) throw new Error('Calendar fetch failed');
        const data = await res.json();
        const total =
          data?.total?.lastYear ??
          (Array.isArray(data?.contributions)
            ? data.contributions.reduce((sum, item) => sum + (item.count || 0), 0)
            : 0);

        if (!cancelled) {
          setCalendarState({
            loading: false,
            error: false,
            total,
            contributions: Array.isArray(data?.contributions)
              ? data.contributions
              : [],
          });
        }
      } catch {
        if (!cancelled) {
          setCalendarState((prev) => ({ ...prev, loading: false, error: true }));
        }
      }
    }

    loadGitHubStats();
    loadGitHubCalendar();

    return () => {
      cancelled = true;
    };
  }, [username]);

  const weeks = useMemo(
    () => groupIntoWeeks(calendarState.contributions),
    [calendarState.contributions]
  );

  return (
    <div className="github-activity-wrapper" aria-label="GitHub Stats and Contribution Calendar">
      <div className="github-activity-header">
        <div>
          <span className="github-eyebrow">Open Source &amp; Consistency</span>
          <h3 className="github-heading">GitHub Stats &amp; Contribution Calendar</h3>
        </div>
        <a
          href={profileData.socialLinks.github}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-ghost github-profile-btn"
        >
          <Github size={16} aria-hidden="true" />
          <span>@{username}</span>
          <ExternalLink size={14} aria-hidden="true" />
        </a>
      </div>

      <div className="github-panels-grid">
        {/* Panel 1: GitHub Stats */}
        <article className="github-panel">
          <div className="github-panel-top">
            <h4 className="github-panel-title">GitHub Stats</h4>
            <span className="github-panel-subtitle">Live GitHub API</span>
          </div>

          {statsState.loading ? (
            <div className="github-loading-state">Loading GitHub profile statistics...</div>
          ) : statsState.error || !statsState.profile ? (
            <div className="github-fallback-state">
              <p>
                Live GitHub stats could not be loaded right now (API rate limit or
                offline environment).
              </p>
              <a
                href={profileData.socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className="github-fallback-link"
              >
                View stats directly on GitHub
              </a>
            </div>
          ) : (
            <div className="github-stats-content">
              <div className="github-kpi-grid">
                <div className="github-kpi-cell">
                  <GitBranch size={16} className="kpi-icon" aria-hidden="true" />
                  <span className="kpi-number tabular-nums">
                    {statsState.profile.public_repos ?? 0}
                  </span>
                  <span className="kpi-label">Public Repos</span>
                </div>

                <div className="github-kpi-cell">
                  <Star size={16} className="kpi-icon" aria-hidden="true" />
                  <span className="kpi-number tabular-nums">
                    {statsState.totalStars}
                  </span>
                  <span className="kpi-label">Total Stars</span>
                </div>

                <div className="github-kpi-cell">
                  <Users size={16} className="kpi-icon" aria-hidden="true" />
                  <span className="kpi-number tabular-nums">
                    {statsState.profile.followers ?? 0}
                  </span>
                  <span className="kpi-label">Followers</span>
                </div>
              </div>

              {statsState.topLanguages.length > 0 && (
                <div className="github-languages-row">
                  <span className="github-lang-title">Top Languages:</span>
                  <span className="github-lang-list">
                    {statsState.topLanguages
                      .map((item) => `${item.lang} (${item.count})`)
                      .join(' · ')}
                  </span>
                </div>
              )}
            </div>
          )}
        </article>

        {/* Panel 2: GitHub Contribution Calendar */}
        <article className="github-panel github-panel--calendar">
          <div className="github-panel-top">
            <h4 className="github-panel-title">
              <Calendar size={16} aria-hidden="true" />
              <span>GitHub Contribution Calendar</span>
            </h4>
            <span className="github-panel-subtitle tabular-nums">
              {calendarState.loading
                ? 'Loading...'
                : calendarState.error
                  ? `@${username}`
                  : `${calendarState.total} contributions (last 12 months)`}
            </span>
          </div>

          {calendarState.loading ? (
            <div className="github-loading-state">Loading contribution calendar...</div>
          ) : calendarState.error || weeks.length === 0 ? (
            <div className="github-fallback-state">
              <p>
                Contribution calendar feed is currently unreachable in this browser
                session.
              </p>
              <a
                href={profileData.socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className="github-fallback-link"
              >
                Open contribution graph on GitHub
              </a>
            </div>
          ) : (
            <div className="calendar-scroll-wrap">
              <div
                className="calendar-grid"
                role="img"
                aria-label={`GitHub contribution calendar for ${username} showing ${calendarState.total} contributions over the last year`}
              >
                {weeks.map((week, wIndex) => (
                  <div key={wIndex} className="calendar-week-col">
                    {week.map((day, dIndex) => {
                      if (!day) {
                        return (
                          <span
                            key={`empty-${wIndex}-${dIndex}`}
                            className="calendar-cell calendar-cell--empty"
                            aria-hidden="true"
                          />
                        );
                      }
                      const level = Math.min(4, Math.max(0, day.level || 0));
                      return (
                        <button
                          key={day.date}
                          type="button"
                          className="calendar-cell"
                          style={{ backgroundColor: LEVEL_COLORS[level] }}
                          aria-label={`${day.count} contributions on ${day.date}`}
                          onMouseEnter={() => setHoveredDay(day)}
                          onFocus={() => setHoveredDay(day)}
                          onMouseLeave={() => setHoveredDay(null)}
                        />
                      );
                    })}
                  </div>
                ))}
              </div>

              <div className="calendar-footer">
                <span className="calendar-hover-readout tabular-nums">
                  {hoveredDay
                    ? `${hoveredDay.count} contribution${hoveredDay.count === 1 ? '' : 's'} on ${hoveredDay.date}`
                    : 'Hover or focus any day cell to inspect activity'}
                </span>
                <div className="calendar-legend" aria-hidden="true">
                  <span>Less</span>
                  {LEVEL_COLORS.map((color, idx) => (
                    <span
                      key={idx}
                      className="legend-swatch"
                      style={{ backgroundColor: color }}
                    />
                  ))}
                  <span>More</span>
                </div>
              </div>
            </div>
          )}
        </article>
      </div>
    </div>
  );
}
