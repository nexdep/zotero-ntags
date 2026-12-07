import { assert } from "chai";
import {
  getItemIDsFromItemTagIDs,
  getItemTagCount,
  getSortableTagCount,
} from "../src/modules/tagNumber";

describe("tag number", function () {
  it("counts item tags", function () {
    assert.strictEqual(getItemTagCount(undefined), 0);
    assert.strictEqual(getItemTagCount({}), 0);
    assert.strictEqual(getItemTagCount({ getTags: () => [] }), 0);
    assert.strictEqual(getItemTagCount({ getTags: () => [{}, {}] }), 2);
  });

  it("returns zero-padded values for numeric sorting", function () {
    const sortableCounts = [0, 2, 10].map((count) =>
      getSortableTagCount({ getTags: () => Array(count).fill({}) }),
    );

    assert.deepEqual(sortableCounts, [
      "0000000000",
      "0000000002",
      "0000000010",
    ]);
    assert.deepEqual([...sortableCounts].sort(), sortableCounts);
  });

  it("extracts unique item IDs from item-tag notifier IDs", function () {
    assert.deepEqual(
      getItemIDsFromItemTagIDs(["12-3", "12-4", "7-3"]),
      [12, 7],
    );
    assert.deepEqual(getItemIDsFromItemTagIDs(["bad", "0-1", ""]), []);
  });
});
