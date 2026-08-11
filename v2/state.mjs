function parseJson(raw) {
  if (typeof raw !== "string") return null;

  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function isNonEmptyString(value) {
  return typeof value === "string" && value.trim().length > 0;
}

function isCalibrationValues(value) {
  return Boolean(value)
    && typeof value.recalledSomething === "boolean"
    && typeof value.wantsMore === "boolean";
}

function isCalibrationEntry(entry) {
  return Boolean(entry)
    && isNonEmptyString(entry.episodeId)
    && isCalibrationValues(entry)
    && isNonEmptyString(entry.recordedAt);
}

export function getNextEpisode(episodes, completedIds) {
  if (!Array.isArray(episodes)) return null;

  const completed = new Set(Array.isArray(completedIds) ? completedIds : []);
  return episodes.find((episode) => episode && !completed.has(episode.id)) ?? null;
}

export function getPendingCalibrationEpisode(episodes, completedIds, entries) {
  if (!Array.isArray(episodes) || !Array.isArray(completedIds)) return null;

  const completed = new Set(completedIds);
  const recorded = new Set(
    Array.isArray(entries)
      ? entries.filter(isCalibrationEntry).map((entry) => entry.episodeId)
      : [],
  );

  return episodes.find((episode) => episode && completed.has(episode.id) && !recorded.has(episode.id)) ?? null;
}

export function readCompletedIds(raw) {
  const parsed = parseJson(raw);
  if (!Array.isArray(parsed)) return [];

  const uniqueIds = new Set();
  return parsed.filter((id) => {
    if (!isNonEmptyString(id) || uniqueIds.has(id)) return false;
    uniqueIds.add(id);
    return true;
  });
}

export function markEpisodeComplete(ids, id) {
  const currentIds = Array.isArray(ids) ? ids.filter(isNonEmptyString) : [];
  if (!isNonEmptyString(id) || currentIds.includes(id)) return [...currentIds];
  return [...currentIds, id];
}

export function readPlaybackPosition(raw, episodeId, duration) {
  const parsed = parseJson(raw);
  if (!parsed || parsed.episodeId !== episodeId) return 0;

  const seconds = Number(parsed.seconds);
  const maxDuration = Number(duration);
  if (!Number.isFinite(seconds) || seconds < 0 || !Number.isFinite(maxDuration) || maxDuration <= 0) {
    return 0;
  }

  return seconds < maxDuration ? seconds : 0;
}

export function addCalibrationResult(entries, episodeId, values, recordedAt) {
  const currentEntries = Array.isArray(entries) ? entries.filter(isCalibrationEntry) : [];
  if (!isNonEmptyString(episodeId) || !isCalibrationValues(values) || !isNonEmptyString(recordedAt)) {
    return currentEntries;
  }

  const nextEntry = {
    episodeId,
    recalledSomething: values.recalledSomething,
    wantsMore: values.wantsMore,
    recordedAt,
  };
  return [...currentEntries.filter((entry) => entry.episodeId !== episodeId), nextEntry];
}
