const TAG_NUMBER_COLUMN_KEY = "tagNumber";
const TAG_NUMBER_LABEL = "Tag Number";
const TAG_NUMBER_SORT_WIDTH = 10;

export function getItemTagCount(item: unknown): number {
  if (!item || typeof (item as { getTags?: unknown }).getTags !== "function") {
    return 0;
  }

  return (item as { getTags: () => unknown[] }).getTags().length;
}

export function getSortableTagCount(item: unknown): string {
  return String(getItemTagCount(item)).padStart(TAG_NUMBER_SORT_WIDTH, "0");
}

export function registerTagNumberColumn(): string | false {
  const registeredDataKey = Zotero.ItemTreeManager.registerColumn({
    pluginID: addon.data.config.addonID,
    dataKey: TAG_NUMBER_COLUMN_KEY,
    label: TAG_NUMBER_LABEL,
    enabledTreeIDs: ["main", "advanced-search"],
    width: "80",
    minWidth: 60,
    showInColumnPicker: true,
    dataProvider: (item: Zotero.Item) => getSortableTagCount(item),
    renderCell: (_index, data, column, _isFirstColumn, doc) => {
      const cell = doc.createElement("span");
      cell.className = `cell ${column.className}`;
      cell.textContent = String(Number(data));
      return cell;
    },
    zoteroPersist: ["width", "hidden", "sortDirection"],
  });

  Zotero.ItemTreeManager.refreshColumns();
  return registeredDataKey;
}

/**
 * Extracts unique item IDs from "itemID-tagID" item-tag notifier IDs.
 */
export function getItemIDsFromItemTagIDs(
  ids: Array<string | number>,
): number[] {
  const itemIDs = new Set<number>();
  for (const id of ids) {
    const itemID = Number(String(id).split("-")[0]);
    if (Number.isInteger(itemID) && itemID > 0) {
      itemIDs.add(itemID);
    }
  }
  return [...itemIDs];
}

/**
 * Zotero caches item-tree row values (including plugin columns) and only
 * clears that cache on item "modify"/"refresh". Library-wide tag deletions
 * emit only "item-tag" events, so trigger an item refresh to keep the tag
 * count current.
 */
export function registerTagNumberNotifier(): string {
  return Zotero.Notifier.registerObserver(
    {
      notify: async (_event, type, ids) => {
        if (type !== "item-tag") {
          return;
        }
        const itemIDs = getItemIDsFromItemTagIDs(ids);
        if (itemIDs.length) {
          await Zotero.Notifier.trigger("refresh", "item", itemIDs);
        }
      },
    },
    ["item-tag"],
    "ntags-tag-count",
  );
}
