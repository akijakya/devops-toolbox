#!/usr/bin/env bash
# usage: check_error_ratio.sh <url> <warn%> <crit%>
# reads http_requests_total from a prometheus /metrics endpoint

url=$1
warn=${2:-5}
crit=${3:-10}

metrics=$(curl -sf --max-time 5 "$url") || { echo "UNKNOWN - cannot fetch $url"; exit 3; }

total=$(echo "$metrics" | awk '/^http_requests_total/ {s += $NF} END {print s+0}')
errors=$(echo "$metrics" | awk '/^http_requests_total.*status="5/ {s += $NF} END {print s+0}')

if [ "$total" -eq 0 ]; then
    echo "OK - no requests yet | ratio=0%;$warn;$crit"
    exit 0
fi

ratio=$((errors * 100 / total))
perf="ratio=${ratio}%;$warn;$crit total=$total errors=$errors"

if [ "$ratio" -ge "$crit" ]; then
    echo "CRITICAL - ${ratio}% of requests failed | $perf"; exit 2
elif [ "$ratio" -ge "$warn" ]; then
    echo "WARNING - ${ratio}% of requests failed | $perf"; exit 1
fi
echo "OK - ${ratio}% of requests failed | $perf"
exit 0
