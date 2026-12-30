cd /home/claude/v3d
for x in gravedad precalentado heatpipe baja piscina; do
 python3 graba2.py $x 0 0 465 >>c0.log 2>&1 & python3 graba2.py $x 1 465 930 >>c1.log 2>&1; wait
 printf "file v_${x}_0.mp4\nfile v_${x}_1.mp4\n" > l_$x.txt; ffmpeg -v error -y -f concat -i l_$x.txt -c copy -movflags +faststart f_$x.mp4 && echo listo $x >> cola.log
done
