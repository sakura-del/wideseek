Script started on 2026-12-09 10:48:55+08:00 [COMMAND="bash /tmp/w05_run.sh" <not executed on terminal>]
[H[2J[3J[1;36mW-05 缓存 key / 命中延迟验收 · 分支 fix/p1-correctness · commit 5272f43[0m

$ ruff check wideseek/retrieval/orchestrator.py wideseek/api/schemas.py tests/test_cache_regressions.py
[1;32mAll checks passed![0m

$ pytest tests/test_cache_regressions.py -q
..                                                                                                               [100%]
2 passed in 0.70s

$ python /tmp/w05_demo.py   # 同一 query：首次 / 重复 / 换 livecrawl
query: W-05 cache acceptance 696bad
columns: wall=客户端往返  lat=latencyMs  cachedLat=首次运行耗时  hit=timings.cache_hit

first      HTTP 200 wall= 3059ms cached=False lat= 2985 cachedLat=None hit=None n=1/t=1
repeat     HTTP 200 wall=   25ms cached=True  lat=    0 cachedLat=2985 hit=1 n=1/t=1
livecrawl  HTTP 200 wall=  343ms cached=False lat=  317 cachedLat=None hit=None n=1/t=1

PASS first-not-cached
PASS first-latency-positive
PASS first-no-cached-latency
PASS repeat-cached
PASS repeat-latency-small
PASS repeat-cachedLatency-equals-first
PASS repeat-cache_hit-flag
PASS livecrawl-isolated

8/8 checks passed

DEMO_EXIT=0

Script done on 2026-12-09 10:49:06+08:00 [COMMAND_EXIT_CODE="0"]
