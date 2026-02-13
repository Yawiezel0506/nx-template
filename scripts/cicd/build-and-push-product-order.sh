#!/bin/bash

# Build and Push Product Order Docker Image to ECR
# This script builds the NX dist, creates a Docker image, and pushes it to ECR

set -e

# Colors
GREEN='\033[0;32m'
RED='\033[0;31m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${BLUE}🐳 Building and pushing product-order Docker image to ECR${NC}"
echo ""

# Step 1: Build with NX
echo -e "${YELLOW}=== Step 1: Building product-order with NX ===${NC}"
if npx nx build product-order; then
  echo -e "${GREEN}✓ Build completed successfully${NC}"
else
  echo -e "${RED}✗ Build failed${NC}"
  exit 1
fi
echo ""

# Step 2: Get ECR details
echo -e "${YELLOW}=== Step 2: Getting ECR repository details ===${NC}"
AWS_ACCOUNT_ID=$(aws sts get-caller-identity --query Account --output text)
AWS_REGION=$(aws configure get region || echo "us-east-1")
ECR_REPO="commerce-v3-product-order"
IMAGE_TAG="product-order"
ECR_URL="${AWS_ACCOUNT_ID}.dkr.ecr.${AWS_REGION}.amazonaws.com/${ECR_REPO}"

echo -e "${BLUE}AWS Account ID: ${AWS_ACCOUNT_ID}${NC}"
echo -e "${BLUE}AWS Region: ${AWS_REGION}${NC}"
echo -e "${BLUE}ECR Repository: ${ECR_REPO}${NC}"
echo -e "${BLUE}Image Tag: ${IMAGE_TAG}${NC}"
echo -e "${BLUE}ECR URL: ${ECR_URL}${NC}"
echo ""

# Step 3: Authenticate with ECR
echo -e "${YELLOW}=== Step 3: Authenticating with ECR ===${NC}"
if aws ecr get-login-password --region "${AWS_REGION}" | docker login --username AWS --password-stdin "${ECR_URL}"; then
  echo -e "${GREEN}✓ ECR authentication successful${NC}"
else
  echo -e "${RED}✗ ECR authentication failed${NC}"
  exit 1
fi
echo ""

# Step 4: Build Docker image
echo -e "${YELLOW}=== Step 4: Building Docker image ===${NC}"
if docker build -t "${ECR_URL}:${IMAGE_TAG}" -f apps/product-order/Dockerfile .; then
  echo -e "${GREEN}✓ Docker image built successfully${NC}"
else
  echo -e "${RED}✗ Docker build failed${NC}"
  exit 1
fi
echo ""

# Step 5: Push to ECR
echo -e "${YELLOW}=== Step 5: Pushing image to ECR ===${NC}"
if docker push "${ECR_URL}:${IMAGE_TAG}"; then
  echo -e "${GREEN}✓ Image pushed successfully${NC}"
else
  echo -e "${RED}✗ Docker push failed${NC}"
  exit 1
fi
echo ""

echo -e "${GREEN}✅ Successfully built and pushed product-order image to ECR!${NC}"
echo -e "${BLUE}Image: ${ECR_URL}:${IMAGE_TAG}${NC}"

