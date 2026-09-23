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
