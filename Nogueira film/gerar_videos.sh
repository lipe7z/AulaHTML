#!/bin/sh
# Rodar na pasta que contém os 3 originais
mkdir -p videos
gera() { # original nome segundo_da_capa
  ffmpeg -y -i "$1" -vf "scale=720:1280" -c:v libx264 -preset slow -crf 26 -pix_fmt yuv420p -c:a aac -b:a 128k -movflags +faststart "videos/$2.mp4"
  ffmpeg -y -ss "$3" -i "$1" -frames:v 1 -vf "scale=720:1280" -c:v libwebp -quality 80 "videos/poster-$4.webp"
}
gera V6_cobertura_cortado.mp4 cobertura-luxo 00:00:05.400 cobertura
gera V3_leilao.mp4            leilao-virada  00:00:15 leilao
gera V5_vo_completo.mp4       vo-dancarina   00:00:01 vo
