import assert from "node:assert/strict";
import test from "node:test";

const stateModuleUrl = new URL("../v2/state.mjs", import.meta.url);

test("selects the first unfinished episode and stops after the week", async () => {
  const { getNextEpisode } = await import(stateModuleUrl);
  const episodes = [{ id: "one" }, { id: "two" }, { id: "three" }];

  assert.equal(getNextEpisode(episodes, []).id, "one");
  assert.equal(getNextEpisode(episodes, ["one"]).id, "two");
  assert.equal(getNextEpisode(episodes, ["one", "two", "three"]), null);
});

test("normalizes malformed local completion data without inventing progress", async () => {
  const { readCompletedIds } = await import(stateModuleUrl);

  assert.deepEqual(readCompletedIds(null), []);
  assert.deepEqual(readCompletedIds("not-json"), []);
  assert.deepEqual(readCompletedIds(JSON.stringify({ completed: true })), []);
  assert.deepEqual(readCompletedIds(JSON.stringify(["one", "one", 3, "two"])), ["one", "two"]);
});

test("marks completion once and preserves the child-owned order", async () => {
  const { markEpisodeComplete } = await import(stateModuleUrl);

  assert.deepEqual(markEpisodeComplete(["one"], "two"), ["one", "two"]);
  assert.deepEqual(markEpisodeComplete(["one", "two"], "two"), ["one", "two"]);
});

test("restores playback only for the matching episode and clamps invalid time", async () => {
  const { readPlaybackPosition } = await import(stateModuleUrl);
  const saved = JSON.stringify({ episodeId: "one", seconds: 182.4 });

  assert.equal(readPlaybackPosition(saved, "one", 900), 182.4);
  assert.equal(readPlaybackPosition(saved, "two", 900), 0);
  assert.equal(readPlaybackPosition(JSON.stringify({ episodeId: "one", seconds: 9999 }), "one", 900), 0);
  assert.equal(readPlaybackPosition("broken", "one", 900), 0);
});

test("stores two independent calibration dimensions and upserts by episode", async () => {
  const { addCalibrationResult } = await import(stateModuleUrl);
  const first = addCalibrationResult(
    [],
    "d1",
    { recalledSomething: false, wantsMore: false },
    "2026-08-12T12:00:00.000Z",
  );

  assert.deepEqual(first, [{
    episodeId: "d1",
    recalledSomething: false,
    wantsMore: false,
    recordedAt: "2026-08-12T12:00:00.000Z",
  }]);
  assert.deepEqual(
    addCalibrationResult(
      first,
      "d1",
      { recalledSomething: true, wantsMore: false },
      "2026-08-12T13:00:00.000Z",
    ),
    [{
      episodeId: "d1",
      recalledSomething: true,
      wantsMore: false,
      recordedAt: "2026-08-12T13:00:00.000Z",
    }],
  );
  assert.deepEqual(addCalibrationResult([], "d1", { recalledSomething: true }, "2026-08-12T12:00:00.000Z"), []);
});

test("offers calibration only for a completed unrecorded episode", async () => {
  const { getPendingCalibrationEpisode } = await import(stateModuleUrl);
  const episodes = [{ id: "d1" }, { id: "d2" }, { id: "d3" }];

  assert.equal(getPendingCalibrationEpisode(episodes, [], []), null);
  assert.equal(getPendingCalibrationEpisode(episodes, ["d1"], []).id, "d1");
  assert.equal(
    getPendingCalibrationEpisode(episodes, ["d1", "d2"], [{ episodeId: "d1", recalledSomething: true, wantsMore: true, recordedAt: "2026-08-12T12:00:00.000Z" }]).id,
    "d2",
  );
  assert.equal(
    getPendingCalibrationEpisode(episodes, ["d1", "d2", "d3"], episodes.map(({ id }) => ({
      episodeId: id,
      recalledSomething: false,
      wantsMore: false,
      recordedAt: "2026-08-12T12:00:00.000Z",
    }))),
    null,
  );
});
