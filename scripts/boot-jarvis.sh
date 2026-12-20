#!/data/data/com.termux/files/usr/bin/sh
# Boot do Jarvis Para Celular (o Termux:Boot executa ~/.termux/boot/* ao ligar).
# Ajuste JARVIS_HOME para a pasta onde voce clonou o repositorio.
JARVIS_HOME="${JARVIS_HOME:-$HOME/jarvis-para-celular}"
termux-wake-lock
if ! curl -s -o /dev/null --max-time 2 http://127.0.0.1:8765/api/status; then
  nohup python3 "$JARVIS_HOME/app/jarvis-server.py" > "$HOME/jarvis-server.log" 2>&1 &
fi
