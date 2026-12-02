#!/usr/bin/env bash
# Assemble the Jagannath Short: frames + voice, then the logo sting (silent, as on the Tulasi Short v3), −14 LUFS.
# usage: bash videos/jagannath-short/mux.sh <framesDir> [out.mp4]
set -euo pipefail
cd "$(dirname "$0")/../.."
FR="$1"; OUT="${2:-videos/jagannath-short/jagannath_short_v1.mp4}"; TMP="$(mktemp -d)"
ffmpeg -v error -y -framerate 30 -i "$FR/f%05d.jpg" -i videos/jagannath-short/voice.mp3 \
  -filter_complex "[1:a]apad,atrim=end=66.6,aformat=sample_rates=48000:channel_layouts=stereo[a]" -map 0:v -map "[a]" \
  -c:v libx264 -preset slow -crf 18 -pix_fmt yuv420p -r 30 -c:a pcm_s16le -t 66.6 "$TMP/main.mkv"
ffmpeg -v error -y -i brand/divine_stories_studio_logo_9x16.mp4 -f lavfi -i anullsrc=r=48000:cl=stereo \
  -map 0:v -map 1:a -c:v libx264 -preset slow -crf 18 -pix_fmt yuv420p -r 30 -c:a pcm_s16le -t 3 "$TMP/logo.mkv"
printf "file '%s'\nfile '%s'\n" "$TMP/main.mkv" "$TMP/logo.mkv" > "$TMP/list.txt"
ffmpeg -v error -y -f concat -safe 0 -i "$TMP/list.txt" -af loudnorm=I=-14:TP=-1:LRA=11 -c:v libx264 -preset slow -crf 18 -pix_fmt yuv420p \
  -c:a aac -b:a 192k -ar 48000 -movflags +faststart "$OUT"
rm -rf "$TMP"; ffprobe -v error -show_entries format=duration -of csv=p=0 "$OUT"
