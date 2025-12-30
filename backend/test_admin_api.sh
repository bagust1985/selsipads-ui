#!/bin/bash

# Admin API v0 - Test Script
# Tests all admin endpoints with proper authentication

BASE_URL="http://localhost:3001/api"
COOKIE_FILE="admin_test_cookies.txt"

# Colors for output
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo "========================================="
echo "Admin API v0 - Comprehensive Test Suite"
echo "========================================="
echo ""

# Step 1: Login as admin (you need to have a user first)
echo -e "${YELLOW}Step 1: Login as Admin${NC}"
echo "Please login first to get session cookie..."
echo "Example: curl -X POST $BASE_URL/auth/login -H 'Content-Type: application/json' -d '{\"walletAddress\":\"0x...\",\"signature\":\"...\"}' -c $COOKIE_FILE"
echo ""
read -p "Press enter when you have logged in and saved cookies to $COOKIE_FILE..."

# ==========================================
# DASHBOARD
# ==========================================
echo ""
echo -e "${YELLOW}=========================================${NC}"
echo -e "${YELLOW}Testing Dashboard${NC}"
echo -e "${YELLOW}=========================================${NC}"

echo -e "\n${GREEN}GET /api/admin/overview${NC}"
curl -X GET "$BASE_URL/admin/overview" \
  -b "$COOKIE_FILE" \
  -H "Content-Type: application/json" \
  -w "\nStatus: %{http_code}\n" \
  -s | jq '.'

# ==========================================
# KYC MANAGEMENT
# ==========================================
echo ""
echo -e "${YELLOW}=========================================${NC}"
echo -e "${YELLOW}Testing KYC Management${NC}"
echo -e "${YELLOW}=========================================${NC}"

echo -e "\n${GREEN}GET /api/admin/kyc (list all)${NC}"
curl -X GET "$BASE_URL/admin/kyc" \
  -b "$COOKIE_FILE" \
  -H "Content-Type: application/json" \
  -w "\nStatus: %{http_code}\n" \
  -s | jq '.'

echo -e "\n${GREEN}GET /api/admin/kyc?status=under_review${NC}"
curl -X GET "$BASE_URL/admin/kyc?status=under_review" \
  -b "$COOKIE_FILE" \
  -H "Content-Type: application/json" \
  -w "\nStatus: %{http_code}\n" \
  -s | jq '.'

# Get first KYC ID for detail test
KYC_ID=$(curl -s -X GET "$BASE_URL/admin/kyc" -b "$COOKIE_FILE" | jq -r '.[0].id // empty')

if [ ! -z "$KYC_ID" ]; then
  echo -e "\n${GREEN}GET /api/admin/kyc/$KYC_ID (detail)${NC}"
  curl -X GET "$BASE_URL/admin/kyc/$KYC_ID" \
    -b "$COOKIE_FILE" \
    -H "Content-Type: application/json" \
    -w "\nStatus: %{http_code}\n" \
    -s | jq '.'

  echo -e "\n${YELLOW}KYC Review Test (approve)${NC}"
  echo "Note: This will approve the KYC. Comment out if you don't want to mutate."
  # Uncomment to test:
  # curl -X POST "$BASE_URL/admin/kyc/$KYC_ID/review" \
  #   -b "$COOKIE_FILE" \
  #   -H "Content-Type: application/json" \
  #   -d '{"action":"approve","note":"Test approval"}' \
  #   -w "\nStatus: %{http_code}\n" \
  #   -s | jq '.'
else
  echo -e "${RED}No KYC found for testing${NC}"
fi

# ==========================================
# PRESALE REVIEW
# ==========================================
echo ""
echo -e "${YELLOW}=========================================${NC}"
echo -e "${YELLOW}Testing Presale Review${NC}"
echo -e "${YELLOW}=========================================${NC}"

echo -e "\n${GREEN}GET /api/admin/presales (list all)${NC}"
curl -X GET "$BASE_URL/admin/presales" \
  -b "$COOKIE_FILE" \
  -H "Content-Type: application/json" \
  -w "\nStatus: %{http_code}\n" \
  -s | jq '.'

echo -e "\n${GREEN}GET /api/admin/presales?status=submitted${NC}"
curl -X GET "$BASE_URL/admin/presales?status=submitted" \
  -b "$COOKIE_FILE" \
  -H "Content-Type: application/json" \
  -w "\nStatus: %{http_code}\n" \
  -s | jq '.'

# Get first presale ID for detail test
PRESALE_ID=$(curl -s -X GET "$BASE_URL/admin/presales" -b "$COOKIE_FILE" | jq -r '.[0].id // empty')

if [ ! -z "$PRESALE_ID" ]; then
  echo -e "\n${GREEN}GET /api/admin/presales/$PRESALE_ID (detail)${NC}"
  curl -X GET "$BASE_URL/admin/presales/$PRESALE_ID" \
    -b "$COOKIE_FILE" \
    -H "Content-Type: application/json" \
    -w "\nStatus: %{http_code}\n" \
    -s | jq '.'

  echo -e "\n${YELLOW}Presale Review Test (approve)${NC}"
  echo "Note: This will approve the presale. Comment out if you don't want to mutate."
  # Uncomment to test:
  # curl -X POST "$BASE_URL/admin/presales/$PRESALE_ID/review" \
  #   -b "$COOKIE_FILE" \
  #   -H "Content-Type: application/json" \
  #   -d '{"action":"approve","note":"Test approval"}' \
  #   -w "\nStatus: %{http_code}\n" \
  #   -s | jq '.'

  echo -e "\n${YELLOW}Presale Pause Test${NC}"
  echo "Note: This will log pause action. Safe to run."
  curl -X POST "$BASE_URL/admin/presales/$PRESALE_ID/pause" \
    -b "$COOKIE_FILE" \
    -H "Content-Type: application/json" \
    -w "\nStatus: %{http_code}\n" \
    -s | jq '.'
else
  echo -e "${RED}No presale found for testing${NC}"
fi

# ==========================================
# DOCUMENT REVIEW
# ==========================================
echo ""
echo -e "${YELLOW}=========================================${NC}"
echo -e "${YELLOW}Testing Document Review${NC}"
echo -e "${YELLOW}=========================================${NC}"

if [ ! -z "$PRESALE_ID" ]; then
  echo -e "\n${GREEN}GET /api/admin/presales/$PRESALE_ID/documents${NC}"
  curl -X GET "$BASE_URL/admin/presales/$PRESALE_ID/documents" \
    -b "$COOKIE_FILE" \
    -H "Content-Type: application/json" \
    -w "\nStatus: %{http_code}\n" \
    -s | jq '.'

  # Get first document ID
  DOC_ID=$(curl -s -X GET "$BASE_URL/admin/presales/$PRESALE_ID/documents" -b "$COOKIE_FILE" | jq -r '.[0].id // empty')

  if [ ! -z "$DOC_ID" ]; then
    echo -e "\n${YELLOW}Document Review Test (approve)${NC}"
    echo "Note: This will approve the document. Comment out if you don't want to mutate."
    # Uncomment to test:
    # curl -X POST "$BASE_URL/admin/documents/$DOC_ID/review" \
    #   -b "$COOKIE_FILE" \
    #   -H "Content-Type: application/json" \
    #   -d '{"action":"approve","note":"Test approval"}' \
    #   -w "\nStatus: %{http_code}\n" \
    #   -s | jq '.'
  else
    echo -e "${RED}No documents found for testing${NC}"
  fi
fi

# ==========================================
# USER INSPECTION
# ==========================================
echo ""
echo -e "${YELLOW}=========================================${NC}"
echo -e "${YELLOW}Testing User Inspection${NC}"
echo -e "${YELLOW}=========================================${NC}"

# Get a user ID from KYC or presale
USER_ID=$(curl -s -X GET "$BASE_URL/admin/kyc" -b "$COOKIE_FILE" | jq -r '.[0].userId // empty')

if [ ! -z "$USER_ID" ]; then
  echo -e "\n${GREEN}GET /api/admin/users/$USER_ID${NC}"
  curl -X GET "$BASE_URL/admin/users/$USER_ID" \
    -b "$COOKIE_FILE" \
    -H "Content-Type: application/json" \
    -w "\nStatus: %{http_code}\n" \
    -s | jq '.'
else
  echo -e "${RED}No user found for testing${NC}"
fi

# ==========================================
# SOCIAL MODERATION
# ==========================================
echo ""
echo -e "${YELLOW}=========================================${NC}"
echo -e "${YELLOW}Testing Social Moderation${NC}"
echo -e "${YELLOW}=========================================${NC}"

echo -e "\n${GREEN}GET /api/admin/alpha/posts${NC}"
curl -X GET "$BASE_URL/admin/alpha/posts?limit=10" \
  -b "$COOKIE_FILE" \
  -H "Content-Type: application/json" \
  -w "\nStatus: %{http_code}\n" \
  -s | jq '.'

# Get first post ID
POST_ID=$(curl -s -X GET "$BASE_URL/admin/alpha/posts" -b "$COOKIE_FILE" | jq -r '.[0].id // empty')

if [ ! -z "$POST_ID" ]; then
  echo -e "\n${YELLOW}Hide Post Test (soft)${NC}"
  echo "Note: This will log hide action. Safe to run."
  curl -X POST "$BASE_URL/admin/alpha/$POST_ID/hide" \
    -b "$COOKIE_FILE" \
    -H "Content-Type: application/json" \
    -w "\nStatus: %{http_code}\n" \
    -s | jq '.'
else
  echo -e "${RED}No posts found for testing${NC}"
fi

# ==========================================
# EMERGENCY CONTROLS
# ==========================================
echo ""
echo -e "${YELLOW}=========================================${NC}"
echo -e "${YELLOW}Testing Emergency Controls${NC}"
echo -e "${YELLOW}=========================================${NC}"

echo -e "\n${GREEN}GET /api/admin/emergency/lock (status)${NC}"
curl -X GET "$BASE_URL/admin/emergency/lock" \
  -b "$COOKIE_FILE" \
  -H "Content-Type: application/json" \
  -w "\nStatus: %{http_code}\n" \
  -s | jq '.'

echo -e "\n${YELLOW}Enable Emergency Lock${NC}"
curl -X POST "$BASE_URL/admin/emergency/lock" \
  -b "$COOKIE_FILE" \
  -H "Content-Type: application/json" \
  -d '{"enabled":true}' \
  -w "\nStatus: %{http_code}\n" \
  -s | jq '.'

echo -e "\n${GREEN}GET /api/admin/emergency/lock (verify enabled)${NC}"
curl -X GET "$BASE_URL/admin/emergency/lock" \
  -b "$COOKIE_FILE" \
  -H "Content-Type: application/json" \
  -w "\nStatus: %{http_code}\n" \
  -s | jq '.'

echo -e "\n${YELLOW}Disable Emergency Lock${NC}"
curl -X POST "$BASE_URL/admin/emergency/lock" \
  -b "$COOKIE_FILE" \
  -H "Content-Type: application/json" \
  -d '{"enabled":false}' \
  -w "\nStatus: %{http_code}\n" \
  -s | jq '.'

# ==========================================
# SUMMARY
# ==========================================
echo ""
echo -e "${YELLOW}=========================================${NC}"
echo -e "${YELLOW}Test Summary${NC}"
echo -e "${YELLOW}=========================================${NC}"
echo ""
echo "All admin endpoints have been tested!"
echo ""
echo "Audit logs should appear in server console with [ADMIN_AUDIT] prefix."
echo ""
echo "To check audit logs:"
echo "  grep 'ADMIN_AUDIT' <server-log-file>"
echo ""
echo "Mutation tests (approve/reject) are commented out by default."
echo "Uncomment them in the script to test actual mutations."
echo ""
echo -e "${GREEN}Testing complete!${NC}"
