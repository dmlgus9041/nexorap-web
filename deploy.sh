#!/bin/bash

echo "===== NEXORA 배포 시작 ====="

echo "[1/4] React 빌드"
npm run build || exit 1

echo "[2/4] 서버 임시 폴더 정리"
ssh -p 22 parkuihyeon@218.155.134.52 \
"rm -rf /tmp/dist" || exit 1

echo "[3/4] Ubuntu 서버로 파일 전송"
scp -P 22 -r ./dist parkuihyeon@218.155.134.52:/tmp/ || exit 1

echo "[4/4] 기존 웹사이트 삭제 및 신규 배포"

ssh -t -p 22 parkuihyeon@218.155.134.52 \
"sudo find /var/www/html -mindepth 1 -maxdepth 1 ! -name game -exec rm -rf {} + &&
sudo cp -av /tmp/dist/. /var/www/html/ &&
sudo nginx -t &&
sudo systemctl reload nginx" || exit 1

echo "===== NEXORA 배포 성공! ====="