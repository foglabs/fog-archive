#!/bin/bash

echo "BEGIN"
cd ..
rm fogarchive.zip
echo "REMOVE"
cd fog-archive
echo "BUILD"
npm run build
cd ..
echo "CRUNCH"
zip -r fogarchive.zip fog-archive/ -x "fog-archive/node_modules/*" "fog-archive/.git/*"
echo "MOVE"
scp -i ~/.ssh/KeysToFog.pem fogarchive.zip ec2-user@foglabs.in:/home/ec2-user/fogarchive.zip
echo "START"
ssh -i ~/.ssh/KeysToFog.pem ec2-user@foglabs.in 'cd /home/ec2-user && unzip fogarchive.zip && sudo mv /usr/src/fog-archive/node_modules/ /usr/src/ && sudo rm -rf /usr/src/fog-archive && sudo mv fog-archive/ /usr/src/ && sudo mv /usr/src/node_modules /usr/src/fog-archive/ && sudo chmod +x /usr/src/fog-archive/start.sh && kill "$( lsof -ti :3000 )"'
echo "Good Night!"
