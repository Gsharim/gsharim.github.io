#!/bin/sh
# enc.sh LANG OUT : the finished film, 1080p and 720p, 60 frames a second, ready to start playing at once
cd "$(dirname "$0")"; l=$1; o=$2; C="-colorspace bt709 -color_primaries bt709 -color_trc bt709 -movflags +faststart -c:a aac -b:a 160k -shortest -threads 2"
X="out_color_matrix=bt709:out_range=tv"
ffmpeg -v error -y -framerate 60 -i fr-$l/%05d.jpg -i mix-$l.wav -vf scale=1920:1080:in_range=pc:$X,format=yuv420p -c:v libx264 -profile:v high -preset medium -tune animation -crf ${3:-28} -maxrate 6M -bufsize 12M -g 240 $C $o/$l-1080.mp4
ffmpeg -v error -y -framerate 60 -i fr-$l/%05d.jpg -i mix-$l.wav -vf scale=1280:720:flags=lanczos:in_range=pc:$X,format=yuv420p -c:v libx264 -profile:v high -preset medium -tune animation -crf ${4:-30} -maxrate 3M -bufsize 6M -g 240 $C $o/$l-720.mp4
true ls -la $o/$l-*.mp4
