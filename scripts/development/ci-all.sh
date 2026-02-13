#!/bin/bash

# CI All Projects
# Runs full CI checks: format, type check, terraform format, lint fix, build, and test

set -e

echo "🚀 Running full CI checks on all projects..."
echo ""

# Colors
GREEN='\033[0;32m'
RED='\033[0;31m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Function to run command and check result
run_check() {
  local command=$1
  local description=$2

  echo -e "${BLUE}Running: ${description}${NC}"
  if eval "$command"; then
    echo -e "${GREEN}✓ ${description} passed${NC}"
    return 0
  else
    echo -e "${RED}✗ ${description} failed${NC}"
    return 1
  fi
}

# 1. Refresh NX graph
echo -e "${YELLOW}=== REFRESHING NX GRAPH ===${NC}"
echo ""
run_check "npm run graph:refresh" "Refresh NX graph"
echo ""

# 2. Format all code
echo -e "${YELLOW}=== FORMATTING ALL CODE ===${NC}"
echo ""
run_check "npx nx format:write" "Format all code"
echo ""

# 3. TypeScript type checking
echo -e "${YELLOW}=== TYPESCRIPT TYPE CHECKING ===${NC}"
echo ""
run_check "npx tsc --noEmit --project tsconfig.json" "TypeScript type check"
echo ""

# 4. Format Terraform files
echo -e "${YELLOW}=== FORMATTING TERRAFORM FILES ===${NC}"
echo ""
run_check "npm run format:terraform" "Format Terraform files"
echo ""

# 5. Lint write (fixes import order, unused imports, etc.)
echo -e "${YELLOW}=== FIXING LINTING ISSUES ===${NC}"
echo ""
run_check "npx nx run-many --target=lint --all --fix" "Fix linting issues (import order, unused imports, etc.)"
echo ""

# 6. Build all projects
echo -e "${YELLOW}=== BUILDING ALL PROJECTS ===${NC}"
echo ""
run_check "npx nx run-many --target=build --all --parallel=3" "Build all projects"
echo ""

# 7. Test all projects
echo -e "${YELLOW}=== TESTING ALL PROJECTS ===${NC}"
echo ""
run_check "npx nx run-many --target=test --all --parallel=3 --passWithNoTests=true" "Test all projects"
echo ""

echo -e "${GREEN}✅ Full CI checks completed successfully!${NC}"

