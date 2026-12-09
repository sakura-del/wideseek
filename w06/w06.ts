Script started on 2026-12-09 11:06:42+08:00 [COMMAND="bash /tmp/w06_run.sh" <not executed on terminal>]
[H[2J[3J[1;36mW-06 入参校验验收 · 分支 fix/p1-correctness · commit 5272f43[0m

$ ruff check wideseek/api/schemas.py tests/test_input_validation.py
[1;32mAll checks passed![0m

$ pytest tests/test_input_validation.py -q
.........                                                                                                        [100%]
9 passed in 0.94s

$ python /tmp/w06_demo.py   # 非法入参逐项打 422，合法请求仍 200
未知字段 searchType      422  loc=body.searchType      type=extra_forbidden
未知 mode              422  loc=body.mode            type=value_error
numResults=-2        422  loc=body.numResults      type=greater_than_equal
numResults=0         422  loc=body.numResults      type=greater_than_equal
numResults=101       422  loc=body.numResults      type=less_than_equal
pageno=0             422  loc=body.pageno          type=value_error
合法 mode=auto         200  results=0  mode=auto

PASS 未知字段 searchType
PASS 未知 mode
PASS numResults=-2
PASS numResults=0
PASS numResults=101
PASS pageno=0
PASS 合法 mode=auto

7/7 checks passed

DEMO_EXIT=0

Script done on 2026-12-09 11:06:53+08:00 [COMMAND_EXIT_CODE="0"]
