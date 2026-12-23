#!/bin/bash
# Prepare the three public DesignSafe views for Lesson 2. See morphology-ddd.md.
set -eu
if [ "$#" -ne 3 ]; then
    echo "Usage: bash $0 20-layers.mp4 20-contacts.mp4 60-layers.mp4" >&2
    exit 2
fi
check_source() {
    local sum
    sum=$(shasum -a 256 < "$1")
    if [ "${sum%% *}" != "$2" ]; then
        echo "Unexpected source for $3. Check the run and view in morphology-ddd.md." >&2
        exit 1
    fi
}
check_source "$1" 8caa2546be3665765badec886cffe0b82600e9d9f4d1516882c608e55a47bfe2 '20° layers'
check_source "$2" d56da718de1afe2aaeda7755b346ecc59ecc42d3037d40cbf32e353da72e2254 '20° contacts'
check_source "$3" eecf40e9fe1c0ee5c9f61b381e330b64a5ba4e641f5e8295fe47684440e04802 '60° layers'

output="$(dirname "$0")/scarp-shapes-media"
mkdir -p "$output"
# Keep samples 0, 3, ... 1113 at their original presentation times.
# Stack them before encoding so both panels always draw from one decoded frame.
panel="select='not(mod(n,3))',crop=2688:1248:1056:592,scale=1120:520:flags=lanczos,setsar=1"
"${FFMPEG:-ffmpeg}" -nostdin -loglevel error -y \
    -threads 3 -i "$1" -threads 3 -i "$2" -threads 3 -i "$3" \
    -filter_complex_threads 3 -filter_complex \
    "[0:v]${panel}[a];[1:v]${panel}[b];[2:v]${panel}[c];[a][b][c]vstack=inputs=3[out]" \
    -map '[out]' -an -c:v libx264 -threads 4 -preset medium -crf 25 -g 25 \
    -pix_fmt yuv420p -r 74/3 -fps_mode cfr -movflags +faststart \
    -metadata title="Chiama et al. (2024b) · D10_K · 20° layers and contacts, 60° layers · FS0.25" \
    -metadata comment="Local teaching comparison. Source https://doi.org/10.17603/ds2-gfsj-pp60" \
    "$output/designsafe.partial.mp4"
mv "$output/designsafe.partial.mp4" "$output/designsafe.mp4"
