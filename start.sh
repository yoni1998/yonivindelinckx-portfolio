#!/bin/bash
set -e
cd "$(dirname "$0")"

if [ "$1" = "--build" ]; then
  docker compose up --build -d
else
  docker compose up -d
fi

open_url() {
  if command -v xdg-open >/dev/null; then
    xdg-open "$1"                 # Linux
  elif command -v open >/dev/null; then
    open "$1"                     # macOS
  elif command -v cmd.exe >/dev/null; then
    cmd.exe //c start "" "$1"     # Windows (Git Bash)
  else
    return 1
  fi
}

wait_and_open() {
  echo "Wachten op $1 ..."
  for i in {1..90}; do
    if curl -sf -o /dev/null "$1"; then
      open_url "$1" || echo "Open zelf: $1"
      return 0
    fi
    sleep 2
  done
  echo "$1 reageert niet, bekijk de logs."
}

wait_and_open http://localhost:3000
wait_and_open http://localhost:1337/admin

docker compose logs -f