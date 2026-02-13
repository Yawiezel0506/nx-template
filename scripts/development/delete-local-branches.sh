#!/bin/bash

# Delete Local Branches Script
# Deletes all local branches except main, release, and develop
# Usage: delete-local-branches.sh [--merged]

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Protected branches that should never be deleted
PROTECTED_BRANCHES=("main" "release" "develop")

# Parse command line arguments
ONLY_MERGED=false
if [[ "$#" -gt 0 ]]; then
  case "$1" in
    --merged|-m)
      ONLY_MERGED=true
      ;;
    --help|-h)
      echo "Usage: $0 [--merged|-m]"
      echo ""
      echo "Options:"
      echo "  --merged, -m    Only delete branches that have been merged"
      echo "  --help, -h      Show this help message"
      echo ""
      echo "Without --merged flag, deletes all non-protected branches."
      exit 0
      ;;
    *)
      echo -e "${RED}Error: Unknown option '$1'${NC}"
      echo "Use --help for usage information"
      exit 1
      ;;
  esac
fi

echo "=========================================="
echo "DELETE LOCAL BRANCHES"
if [ "$ONLY_MERGED" = true ]; then
  echo -e "Mode: ${YELLOW}Merged branches only${NC}"
else
  echo -e "Mode: ${YELLOW}All non-protected branches${NC}"
fi
echo "=========================================="
echo ""

# Check if we're in a git repository
if ! git rev-parse --git-dir > /dev/null 2>&1; then
  echo -e "${RED}Error: Not in a git repository${NC}"
  exit 1
fi

# Get current branch
CURRENT_BRANCH=$(git branch --show-current)
echo -e "Current branch: ${GREEN}${CURRENT_BRANCH}${NC}"
echo ""

# Check if current branch is protected
if [[ " ${PROTECTED_BRANCHES[@]} " =~ " ${CURRENT_BRANCH} " ]]; then
  echo -e "${GREEN}Current branch is protected (${CURRENT_BRANCH})${NC}"
else
  echo -e "${YELLOW}Warning: Current branch (${CURRENT_BRANCH}) will be deleted if it's not protected${NC}"
fi

echo ""
echo "Protected branches (will NOT be deleted):"
for branch in "${PROTECTED_BRANCHES[@]}"; do
  echo -e "  - ${GREEN}${branch}${NC}"
done

echo ""
echo "Branches to be deleted:"

# Get all local branches except protected ones
BRANCHES_TO_DELETE=()

# Determine which git command to use
if [ "$ONLY_MERGED" = true ]; then
  # Get only merged branches (merged into current branch)
  BRANCH_LIST=$(git branch --merged "$CURRENT_BRANCH" 2>/dev/null || git branch --merged)
else
  # Get all branches
  BRANCH_LIST=$(git branch)
fi

while IFS= read -r branch; do
  # Remove leading asterisk and whitespace (current branch marker)
  branch=$(echo "$branch" | sed 's/^\*\?[[:space:]]*//')

  # Skip if branch is protected
  if [[ " ${PROTECTED_BRANCHES[@]} " =~ " ${branch} " ]]; then
    continue
  fi

  # Skip if branch is the current branch (we'll handle it separately)
  if [[ "$branch" == "$CURRENT_BRANCH" ]]; then
    continue
  fi

  BRANCHES_TO_DELETE+=("$branch")
done < <(echo "$BRANCH_LIST")

# Display branches to be deleted
if [ ${#BRANCHES_TO_DELETE[@]} -eq 0 ]; then
  echo -e "  ${GREEN}No branches to delete${NC}"
  echo ""
  exit 0
fi

for branch in "${BRANCHES_TO_DELETE[@]}"; do
  echo -e "  - ${YELLOW}${branch}${NC}"
done

echo ""
read -p "Are you sure you want to delete these ${#BRANCHES_TO_DELETE[@]} branch(es)? (yes/no): " -r
echo ""

if [[ ! $REPLY =~ ^[Yy][Ee][Ss]$ ]]; then
  echo -e "${YELLOW}Operation cancelled${NC}"
  exit 0
fi

# Delete branches
DELETED_COUNT=0
FAILED_COUNT=0

# Temporarily disable exit on error for the deletion loop
set +e
for branch in "${BRANCHES_TO_DELETE[@]}"; do
  if git branch -D "$branch" 2>/dev/null; then
    echo -e "${GREEN}✓ Deleted: ${branch}${NC}"
    DELETED_COUNT=$((DELETED_COUNT + 1))
  else
    echo -e "${RED}✗ Failed to delete: ${branch}${NC}"
    FAILED_COUNT=$((FAILED_COUNT + 1))
  fi
done
set -e  # Re-enable exit on error

echo ""
echo "=========================================="
echo -e "${GREEN}Summary:${NC}"
echo -e "  Deleted: ${GREEN}${DELETED_COUNT}${NC} branch(es)"
if [ $FAILED_COUNT -gt 0 ]; then
  echo -e "  Failed: ${RED}${FAILED_COUNT}${NC} branch(es)"
fi
echo "=========================================="

