# NTags

![NTags icon](addon/content/icons/tag-icon-96.png)

Minimal Zotero 10 plugin that adds:

- a sortable `Tag Number` column to the item tree

Requires Zotero 10 and is marked compatible through Zotero 11.x.

The item-tree column is hidden by default and can be enabled from the column
picker. For advanced searches, use Zotero 10's built-in `Number of Tags`
condition, which supports `is`, `is not`, `is less than`, and `is greater than`.

Saved searches created with the custom `Tag Number` condition from an earlier
NTags release must be recreated with Zotero's `Number of Tags` condition.

## Installation

Download the latest `n-tags.xpi` from the GitHub releases page and install it
from Zotero's Add-ons Manager.

## Usage

Enable the `Tag Number` column from the item-tree column picker. Use Zotero's
`Number of Tags` condition in Advanced Search to find items by the number of
assigned tags.

## Development

```sh
npm install
npm run build
```

## Release

The repository includes the template release workflow. Pushing a version tag
matching `v**` starts `.github/workflows/release.yml`, which builds the plugin
and runs `npm run release` to attach the generated XPI and update metadata to a
GitHub release.

## Acknowledgements

This plugin is built from the
[Zotero Plugin Template](https://github.com/windingwind/zotero-plugin-template)
project.
