#!/bin/bash
if [[ $(/usr/bin/lsof -ti :3000) ]]; then
    echo "Bustin!"
else
  cd /usr/src/fog-archive && NVM_DIR="/home/ec2-user/.nvm" [ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh" && nvm use 26.12.1 && NODE_ENV=production npm start 0<&- &>>/home/ec2-user/booty.log &
fi