#!/usr/bin/env bash
# Assemble the Jagannath long video: frames + the 9 voice parts (gaps as in long.js), the logo sting (silent) after Part 1, −14 LUFS.
# usage: bash videos/jagannath-long/mux.sh <framesDir> [out.mp4]
set -euo pipefail
cd "$(dirname "$0")/../.."
FR="$1"; OUT="${2:-videos/jagannath-long/jagannath_long_v1.mp4}"; TMP="$(mktemp -d)"
read -r T1 DUR GAP <<< "$(node -e "const m=require('./videos/jagannath-long/long.js'); console.log(m.P[1].toFixed(3), m.DURATION, m.GAP)")"
# voice: each part padded with GAP of silence, the last one with the tail
IN=""; FC=""; for i in 1 2 3 4 5 6 7 8 9; do IN="$IN -i videos/jagannath-long/voice/part0$i.mp3"; FC="$FC[$((i-1)):a]aformat=sample_rates=48000:channel_layouts=stereo,apad=pad_dur=$GAP[a$i];"; done
ffmpeg -v error -y $IN -filter_complex "${FC}[a1][a2][a3][a4][a5][a6][a7][a8][a9]concat=n=9:v=0:a=1,apad,atrim=end=$DUR[a]" -map "[a]" -c:a pcm_s16le "$TMP/voice_only.wav"
# music bed + sound effects (same palette and level as the Tulasi long video), music 18 dB under the voice and ducked while speaking
if [ "${NOMUSIC:-0}" != 1 ]; then
  python3 -I videos/jagannath-long/make_music.py "$TMP/music.wav"
  python3 -I videos/jagannath-long/sfx_cues.py "$TMP/cues.json" && python3 -I engine/sfx.py "$TMP/cues.json" "$TMP/sfx.wav" "$DUR"
  LV=$(ffmpeg -hide_banner -i "$TMP/voice_only.wav" -af ebur128 -f null - 2>&1 | grep -E "^\s+I:" | tail -1 | awk '{print $2}')
  LM=$(ffmpeg -hide_banner -i "$TMP/music.wav" -af ebur128 -f null - 2>&1 | grep -E "^\s+I:" | tail -1 | awk '{print $2}')
  MG=$(python3 -c "print(round($LV - 18 - ($LM), 2))"); echo "voice $LV LUFS, music $LM LUFS -> music gain $MG dB"
  ffmpeg -v error -y -i "$TMP/voice_only.wav" -i "$TMP/music.wav" -i "$TMP/sfx.wav" -filter_complex \
    "[0:a]aresample=48000,asplit=2[v][sc];[1:a]aresample=48000,volume=${MG}dB[m0];[m0][sc]sidechaincompress=threshold=0.03:ratio=3:attack=40:release=600:makeup=1[m];[2:a]aresample=48000,volume=${SFXV:-0.18}[s];[v][m][s]amix=inputs=3:duration=first:normalize=0[a]" \
    -map "[a]" -c:a pcm_s16le "$TMP/voice.wav"
else cp "$TMP/voice_only.wav" "$TMP/voice.wav"; fi
[ -n "${AUDIO_ONLY:-}" ] && { cp "$TMP/voice.wav" "$AUDIO_ONLY"; rm -rf "$TMP"; exit 0; }
ffmpeg -v error -y -framerate 30 -i "$FR/f%05d.jpg" -i "$TMP/voice.wav" -map 0:v -map 1:a -c:v libx264 -preset medium -crf 19 -pix_fmt yuv420p -r 30 -c:a pcm_s16le -t "$DUR" "$TMP/main.mkv"
ffmpeg -v error -y -i "$TMP/main.mkv" -t "$T1" -c:v libx264 -preset medium -crf 19 -pix_fmt yuv420p -c:a pcm_s16le "$TMP/a.mkv"
ffmpeg -v error -y -ss "$T1" -i "$TMP/main.mkv" -c:v libx264 -preset medium -crf 19 -pix_fmt yuv420p -c:a pcm_s16le "$TMP/b.mkv"
ffmpeg -v error -y -i brand/divine_stories_studio_logo_16x9.mp4 -f lavfi -i anullsrc=r=48000:cl=stereo -map 0:v -map 1:a -vf scale=1920:1080,fps=30 -c:v libx264 -preset medium -crf 19 -pix_fmt yuv420p -c:a pcm_s16le -t 3 "$TMP/logo.mkv"
printf "file '%s'\nfile '%s'\nfile '%s'\n" "$TMP/a.mkv" "$TMP/logo.mkv" "$TMP/b.mkv" > "$TMP/list.txt"
ffmpeg -v error -y -f concat -safe 0 -i "$TMP/list.txt" -af loudnorm=I=-14:TP=-1:LRA=11 -c:v libx264 -preset medium -crf 20 -pix_fmt yuv420p -c:a aac -b:a 192k -ar 48000 -movflags +faststart "$OUT"
rm -rf "$TMP"; ffprobe -v error -show_entries format=duration -of csv=p=0 "$OUT"
