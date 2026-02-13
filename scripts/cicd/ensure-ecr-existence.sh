#!/bin/bash

# Ensure ECR Repositories Exist
# This script runs terraform apply with --target flags for ECR repositories only
# Ensures ECR repositories exist before building and pushing Docker images

set -e

# Colors
GREEN='\033[0;32m'
RED='\033[0;31m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${BLUE}🔧 Ensuring ECR repositories exist via Terraform${NC}"
echo ""

# Determine Terraform environment from ENV variable
if [ -z "$ENV" ]; then
  echo -e "${RED}✗ ENV environment variable is not set${NC}"
  exit 1
fi

case "$ENV" in
  dev)
    TERRAFORM_ENV="dbs-dev"
    ;;
  ppe)
    TERRAFORM_ENV="ppe"
    ;;
  prod)
    TERRAFORM_ENV="prod"
    ;;
  *)
    TERRAFORM_ENV="$ENV"
    ;;
esac

echo -e "${BLUE}Environment: ${ENV} -> Terraform Environment: ${TERRAFORM_ENV}${NC}"
echo ""

# Check if Terraform is available
if ! command -v terraform &> /dev/null; then
  echo -e "${YELLOW}⚠ Terraform not found, installing...${NC}"
  rm -rf terraform terraform.zip
  curl -o terraform.zip https://releases.hashicorp.com/terraform/1.12.2/terraform_1.12.2_linux_amd64.zip
  unzip -o terraform.zip
  chmod +x terraform
  mkdir -p ~/bin
  mv terraform ~/bin/
  export PATH="$HOME/bin:$PATH"
fi

# Navigate to Terraform environment directory
TERRAFORM_DIR="cicd/infra/environments/${TERRAFORM_ENV}"
if [ ! -d "$TERRAFORM_DIR" ]; then
  echo -e "${RED}✗ Terraform directory not found: ${TERRAFORM_DIR}${NC}"
  exit 1
fi

cd "$TERRAFORM_DIR"
echo -e "${BLUE}Working directory: $(pwd)${NC}"
echo ""

# Initialize Terraform
echo -e "${YELLOW}=== Initializing Terraform ===${NC}"
if terraform init -input=false; then
  echo -e "${GREEN}✓ Terraform initialized${NC}"
else
  echo -e "${RED}✗ Terraform initialization failed${NC}"
  exit 1
fi
echo ""

# Apply Terraform with targets for ECR repositories only
echo -e "${YELLOW}=== Applying ECR repositories ===${NC}"
echo -e "${BLUE}Targets:${NC}"
echo -e "${BLUE}  - module.commerce.aws_ecr_repository.commerce_v3_shopping_cart${NC}"
echo -e "${BLUE}  - module.commerce.aws_ecr_repository.commerce_v3_product_order${NC}"
echo -e "${BLUE}  - module.commerce.aws_ecr_repository.commerce_v3_central${NC}"
echo ""

if terraform apply \
  -input=false \
  -auto-approve \
  -target=module.commerce.aws_ecr_repository.commerce_v3_shopping_cart \
  -target=module.commerce.aws_ecr_repository.commerce_v3_product_order \
  -target=module.commerce.aws_ecr_repository.commerce_v3_central; then
  echo -e "${GREEN}✓ ECR repositories ensured${NC}"
else
  echo -e "${RED}✗ Terraform apply failed${NC}"
  exit 1
fi
echo ""

echo -e "${GREEN}✅ ECR repositories are ready${NC}"
