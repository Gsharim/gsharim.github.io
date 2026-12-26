#!/bin/sh
# the site as it will be after the publish, in a folder of its own
W=/tmp/w/live; rm -rf $W/wnew; mkdir -p $W/wnew; cd /home/user/gsharim.github.io; cp -r $(ls -A | grep -v '^.git$') $W/wnew/; ln -s /tmp/w/es/node_modules $W/wnew/node_modules; cd $W/wnew; NOPULL=1 sh tools/promote.sh; rm node_modules
