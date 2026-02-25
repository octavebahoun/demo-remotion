#!/bin/bash

#═══════════════════════════════════════════
# AcademiX — Script de rendu des 5 vidéos
#═══════════════════════════════════════════

set -e

ENTRY="src/index.ts"
CODEC="h264"
IMAGE_FORMAT="jpeg"

# Couleurs
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[0;33m'
NC='\033[0m'

echo -e "${BLUE}"
echo "🎬 ═══════════════════════════════════════════"
echo "   AcademiX — Génération des Vidéos"
echo "   Résolution: 1920x1080 | FPS: 30 | H264"
echo "═══════════════════════════════════════════════"
echo -e "${NC}"

# Vidéos à rendre
declare -A VIDEOS
VIDEOS=(
  ["AcademiXVideo"]="out/academix-presentation.mp4"
  ["SuperAdminVideo"]="out/super-admin.mp4"
  ["ChefDeptVideo"]="out/chef-departement.mp4"
  ["AIShowcaseVideo"]="out/ai-showcase.mp4"
  ["ChatCollabVideo"]="out/chat-collaboration.mp4"
)

# Si un argument est passé, ne rendre que cette vidéo
if [ -n "$1" ]; then
  if [ -z "${VIDEOS[$1]}" ]; then
    echo -e "${YELLOW}❌ Vidéo '$1' inconnue. Options:${NC}"
    for key in "${!VIDEOS[@]}"; do
      echo "   - $key → ${VIDEOS[$key]}"
    done
    exit 1
  fi
  
  echo -e "${GREEN}🎬 Rendu de : $1${NC}"
  echo "   Sortie: ${VIDEOS[$1]}"
  echo ""
  npx remotion render "$ENTRY" "$1" "${VIDEOS[$1]}" \
    --codec="$CODEC" \
    --image-format="$IMAGE_FORMAT"
  echo ""
  echo -e "${GREEN}✅ Terminé ! → ${VIDEOS[$1]}${NC}"
  exit 0
fi

# Sinon, rendre toutes les vidéos
mkdir -p out

TOTAL=${#VIDEOS[@]}
COUNT=0

for ID in AcademiXVideo SuperAdminVideo ChefDeptVideo AIShowcaseVideo ChatCollabVideo; do
  COUNT=$((COUNT + 1))
  OUTPUT="${VIDEOS[$ID]}"
  echo ""
  echo -e "${BLUE}════════════════════════════════════════${NC}"
  echo -e "${GREEN}🎬 [$COUNT/$TOTAL] Rendu de : $ID${NC}"
  echo -e "   Sortie: $OUTPUT"
  echo -e "${BLUE}════════════════════════════════════════${NC}"
  echo ""
  
  npx remotion render "$ENTRY" "$ID" "$OUTPUT" \
    --codec="$CODEC" \
    --image-format="$IMAGE_FORMAT"
  
  echo -e "${GREEN}✅ $ID terminé !${NC}"
done

echo ""
echo -e "${GREEN}"
echo "═══════════════════════════════════════════"
echo "   ✅ TOUTES LES VIDÉOS SONT GÉNÉRÉES !"
echo "═══════════════════════════════════════════"
echo ""
echo "   📂 out/"
for ID in AcademiXVideo SuperAdminVideo ChefDeptVideo AIShowcaseVideo ChatCollabVideo; do
  echo "      → ${VIDEOS[$ID]}"
done
echo -e "${NC}"
