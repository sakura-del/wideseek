Script started on 2026-12-09 11:14:37+08:00 [COMMAND="bash /tmp/w08_run.sh" <not executed on terminal>]
[H[2J[3J[1;36mW-08 默认鉴权 + 状态接口裁剪验收 · 分支 fix/p0-security · commit a9e3339[0m

$ ruff check wideseek/api/app.py wideseek/config.py tests/test_security_defaults.py
[1;32mAll checks passed![0m

$ pytest tests/test_security_defaults.py -q
.......                                                                                                          [100%]
7 passed in 3.00s

$ python /tmp/w08_demo.py   # 默认无 key / 错 key / 静态 key + 两个状态接口字段
/health       200  keys=['auth_required', 'llm', 'mcp', 'providers', 'searxng', 'status', 'version']
/stats        200  settings_keys=6  auth=['required']  providers=23
/v1/search    no key      -> 401  API key required. Pass 'Authorization: Bearer wsk_...' or 'x-api-key: 
/v1/search    wrong key   -> 401  Invalid or revoked API key
/v1/search    static key  -> 200  results=2

PASS health-200
PASS health-no-upstream-urls
PASS health-no-searxng-url
PASS health-no-ai-block
PASS health-no-index-counts
PASS stats-200
PASS stats-no-searxng-url
PASS stats-no-llm-urls
PASS stats-no-managed-keys
PASS stats-provider-whitelist
PASS search-without-key-401
PASS search-without-key-detail
PASS search-bad-key-401
PASS search-valid-key-200

14/14 checks passed

DEMO_EXIT=0

Script done on 2026-12-09 11:14:48+08:00 [COMMAND_EXIT_CODE="0"]
