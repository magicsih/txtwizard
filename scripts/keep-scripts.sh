#!/usr/bin/env bash
# Add the scripts of earlier deployments to a build. Their retention period decides how long they stay.
# File names contain a content hash, so a file that already exists is the same file.
set -euo pipefail
target=$1
artifacts="repos/$GITHUB_REPOSITORY/actions/artifacts"
archive=$(mktemp)
trap 'rm -f "$archive"' EXIT

# A pull request from a fork can upload an artifact with the same name. Take only this repository's.
ids=$(gh api --paginate "$artifacts?name=page-scripts&per_page=100" --jq '.artifacts[]
  | select((.expired | not) and .workflow_run.head_repository_id == .workflow_run.repository_id)
  | .id')
before=$(find "$target" -type f | wc -l)
for id in $ids; do
  gh api "$artifacts/$id/zip" > "$archive"
  unzip -nq "$archive" -d "$target"
done
echo "$(wc -w <<< "$ids") deployments, $before files before, $(find "$target" -type f | wc -l) after"
