import { assert } from "chai";
import { config } from "../package.json";

describe("startup", function () {
  it("should have plugin instance defined", function () {
    assert.isNotEmpty(Zotero[config.addonInstance]);
  });

  it("should register the tag-number column", function () {
    const plugin = Zotero[config.addonInstance] as typeof addon;
    const dataKey = plugin.data.tagNumberColumnDataKey;

    assert.isString(dataKey);
    assert.isTrue(Zotero.ItemTreeManager.isCustomColumn(dataKey as string));
  });

  it("should use Zotero's native tag-count search condition", function () {
    const operators = ["is", "isNot", "isLessThan", "isGreaterThan"];

    assert.isOk(Zotero.SearchConditions.get("numTags"));
    for (const operator of operators) {
      assert.isTrue(Zotero.SearchConditions.hasOperator("numTags", operator));
    }
    assert.isUndefined(Zotero.SearchConditions.get("tagNumber"));
  });
});
