Script started on 2026-12-09 10:22:33+08:00 [COMMAND="bash /tmp/w04_demo.sh" TERM="xterm-256color" TTY="/dev/pts/43" COLUMNS="120" LINES="60"]
[H[2J[3J[1;36mW-04 评测器验收 · 分支 fix/p1-correctness · commit bd2fd25[0m

$ ruff check wideseek/eval/runner.py tests/test_eval_runner.py
[1;32mAll checks passed![0m

$ pytest tests/test_eval_runner.py -q
...................                                                                                              [100%]
19 passed in 0.16s

$ python /tmp/w04_match_demo.py   # 旧/新匹配逻辑同一输入的判定
anchor                                     result                                       old    new    verdict
------------------------------------------------------------------------------------------------------------------------
https://example.com/paper                  https://example.com/paper                    True   True   
https://example.com/paper                  https://example.com/paper-v2                 True   False  changed
https://example.com/                       https://example.com/about                    True   False  changed
http://arxiv.org/abs/2309.06180            https://arxiv.org/abs/2309.06180v2           False  True   changed
https://example.com/blog/post              https://example.com/blog/post/part-2         True   True   
https://example.com/a                      https://other.com/a                          False  False  

6 cases, 3 decision(s) changed by the fix

$ wideseek eval --mode auto --top-k 10   # 24 条 golden（本次冷缓存）
  python asyncio 官方文档                      recall=1.00 mrr=1.00 ndcg=0.92 6117ms
10:22:48 WARNING wideseek.http: fetch_json failed https://api.semanticscholar.org/graph/v1/paper/search: Client error '429 ' for url 'https://api.semanticscholar.org/graph/v1/paper/search?query=Attention+Is+All+You+Need+%E8%AE%BA%E6%96%87&limit=15&fields=title%2Cabstract%2Curl%2Cyear%2Cauthors%2CcitationCount%2CexternalIds%2CopenAccessPdf%2CpublicationDate%2Cvenue'
For more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/429
  Attention Is All You Need 论文             recall=1.00 mrr=0.25 ndcg=0.43 5842ms
10:22:53 WARNING wideseek.http: fetch_json failed https://api.semanticscholar.org/graph/v1/paper/search: Client error '429 ' for url 'https://api.semanticscholar.org/graph/v1/paper/search?query=%E6%8E%A8%E7%90%86+%E4%BC%98%E5%8C%96+%E6%A8%A1%E5%9E%8B+kv+cache+pagedattention&limit=15&fields=title%2Cabstract%2Curl%2Cyear%2Cauthors%2CcitationCount%2CexternalIds%2CopenAccessPdf%2CpublicationDate%2Cvenue'
For more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/429
10:22:54 WARNING wideseek.http: fetch_json failed https://api.openalex.org/works: Client error '429 Too Many Requests' for url 'https://api.openalex.org/works?search=kv+cache+pagedattention&per-page=15&sort=relevance_score%3Adesc&select=id%2Cdoi%2Ctitle%2Cpublication_year%2Ccited_by_count%2Cprimary_location%2Cbest_oa_location%2Clocations%2Cauthorships%2Cabstract_inverted_index%2Cpublication_date%2Ctype%2Cids'
For more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/429
  大模型推理 KV Cache 优化 PagedAttention         recall=1.00 mrr=1.00 ndcg=0.86 3482ms
  rust web 框架 推荐                           recall=0.25 mrr=1.00 ndcg=1.00 4475ms
  vLLM 推理框架 github                         recall=0.00 mrr=0.00 ndcg=0.00 3503ms
  什么是 RAG 检索增强生成                           recall=0.00 mrr=0.25 ndcg=0.53 3329ms
  fastapi 中文 教程                            recall=0.00 mrr=0.00 ndcg=0.00 4402ms
  docker compose 安装                        recall=0.50 mrr=1.00 ndcg=1.00 6371ms
  如何用 Python 读取 Excel 文件                   recall=0.00 mrr=0.00 ndcg=0.00 5668ms
  linux 查看端口占用                             recall=0.40 mrr=1.00 ndcg=0.83 2791ms
  字节跳动 公司简介                                recall=0.50 mrr=1.00 ndcg=1.00 2625ms
10:23:30 WARNING wideseek.http: fetch_json failed https://api.semanticscholar.org/graph/v1/paper/search: Client error '429 ' for url 'https://api.semanticscholar.org/graph/v1/paper/search?query=OpenAI+GPT-4+Technical+Report&limit=15&fields=title%2Cabstract%2Curl%2Cyear%2Cauthors%2CcitationCount%2CexternalIds%2CopenAccessPdf%2CpublicationDate%2Cvenue'
For more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/429
10:23:31 WARNING wideseek.http: fetch_json failed https://api.openalex.org/works: Client error '429 Too Many Requests' for url 'https://api.openalex.org/works?search=%22OpenAI+GPT-4+Technical+Report%22&per-page=15&sort=relevance_score%3Adesc&select=id%2Cdoi%2Ctitle%2Cpublication_year%2Ccited_by_count%2Cprimary_location%2Cbest_oa_location%2Clocations%2Cauthorships%2Cabstract_inverted_index%2Cpublication_date%2Ctype%2Cids'
For more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/429
  OpenAI GPT-4 Technical Report            recall=1.00 mrr=1.00 ndcg=1.00 3575ms
  how to learn rust programming language   recall=0.33 mrr=1.00 ndcg=1.00 6324ms
10:23:40 WARNING wideseek.http: fetch_json failed https://api.semanticscholar.org/graph/v1/paper/search: Client error '429 ' for url 'https://api.semanticscholar.org/graph/v1/paper/search?query=MTEB+embedding+benchmark+leaderboard&limit=15&fields=title%2Cabstract%2Curl%2Cyear%2Cauthors%2CcitationCount%2CexternalIds%2CopenAccessPdf%2CpublicationDate%2Cvenue'
For more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/429
  MTEB embedding benchmark leaderboard     recall=0.50 mrr=0.33 ndcg=0.50 5250ms
  向量数据库 对比 选型                              recall=1.00 mrr=0.50 ndcg=0.77 5556ms
10:23:51 WARNING wideseek.http: fetch_json failed https://pypi.org/pypi/qwen2.5/json: Client error '404 Not Found' for url 'https://pypi.org/pypi/qwen2.5/json'
For more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/404
  Qwen2.5 开源模型 huggingface                 recall=1.00 mrr=1.00 ndcg=1.00 3379ms
  Transformer 结构详解 图解                      recall=1.00 mrr=1.00 ndcg=0.91 4168ms
  Common Crawl 数据集 介绍                      recall=1.00 mrr=1.00 ndcg=1.00 5740ms
  小米 SU7 最新消息                              recall=1.00 mrr=1.00 ndcg=0.88 3859ms
10:24:08 WARNING wideseek.http: fetch_json failed https://api.semanticscholar.org/graph/v1/paper/search: Client error '429 ' for url 'https://api.semanticscholar.org/graph/v1/paper/search?query=vector+database+benchmark+comparison&limit=15&fields=title%2Cabstract%2Curl%2Cyear%2Cauthors%2CcitationCount%2CexternalIds%2CopenAccessPdf%2CpublicationDate%2Cvenue'
For more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/429
  vector database benchmark comparison     recall=0.00 mrr=0.00 ndcg=0.00 6593ms
  糖尿病 饮食 注意事项                              recall=0.40 mrr=0.50 ndcg=0.69 3066ms
  pandas merge 用法                          recall=0.00 mrr=0.00 ndcg=0.00 4943ms
  HN 上关于 Arc browser 的讨论                   recall=0.40 mrr=1.00 ndcg=1.00 5136ms
10:24:28 WARNING wideseek.http: fetch_json failed https://pypi.org/pypi/stable/json: Client error '404 Not Found' for url 'https://pypi.org/pypi/stable/json'
For more information check: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/404
  stable diffusion webui github            recall=0.50 mrr=1.00 ndcg=1.00 6131ms
[1m{[0m
  [1;34m"mode"[0m: [32m"auto"[0m,
  [1;34m"top_k"[0m: [1;36m10[0m,
  [1;34m"n_cases"[0m: [1;36m24[0m,
  [1;34m"recall"[0m: [1;36m0.5326[0m,
  [1;34m"mrr"[0m: [1;36m0.6597[0m,
  [1;34m"ndcg"[0m: [1;36m0.6804[0m,
  [1;34m"avg_latency_ms"[0m: [1;36m4680[0m
[1m}[0m
[3m                         Per-query (mode=auto, k=10)                         [0m
┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┳━━━━━━━━┳━━━━━━┳━━━━━━━┳━━━━━━━━━┓
┃[1m [0m[1mquery                                  [0m[1m [0m┃[1m [0m[1mrecall[0m[1m [0m┃[1m [0m[1mmrr [0m[1m [0m┃[1m [0m[1mndcg [0m[1m [0m┃[1m [0m[1mlatency[0m[1m [0m┃
┡━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━╇━━━━━━━━╇━━━━━━╇━━━━━━━╇━━━━━━━━━┩
│ python asyncio 官方文档                 │ 1.00   │ 1.00 │ 0.920 │ 6117    │
│ Attention Is All You Need 论文          │ 1.00   │ 0.25 │ 0.431 │ 5842    │
│ 大模型推理 KV Cache 优化 PagedAttention │ 1.00   │ 1.00 │ 0.859 │ 3482    │
│ rust web 框架 推荐                      │ 0.25   │ 1.00 │ 1.000 │ 4475    │
│ vLLM 推理框架 github                    │ 0.00   │ 0.00 │ 0.000 │ 3503    │
│ 什么是 RAG 检索增强生成                 │ 0.00   │ 0.25 │ 0.532 │ 3329    │
│ fastapi 中文 教程                       │ 0.00   │ 0.00 │ 0.000 │ 4402    │
│ docker compose 安装                     │ 0.50   │ 1.00 │ 1.000 │ 6371    │
│ 如何用 Python 读取 Excel 文件           │ 0.00   │ 0.00 │ 0.000 │ 5668    │
│ linux 查看端口占用                      │ 0.40   │ 1.00 │ 0.832 │ 2791    │
│ 字节跳动 公司简介                       │ 0.50   │ 1.00 │ 1.000 │ 2625    │
│ OpenAI GPT-4 Technical Report           │ 1.00   │ 1.00 │ 1.000 │ 3575    │
│ how to learn rust programming language  │ 0.33   │ 1.00 │ 1.000 │ 6324    │
│ MTEB embedding benchmark leaderboard    │ 0.50   │ 0.33 │ 0.500 │ 5250    │
│ 向量数据库 对比 选型                    │ 1.00   │ 0.50 │ 0.774 │ 5556    │
│ Qwen2.5 开源模型 huggingface            │ 1.00   │ 1.00 │ 1.000 │ 3379    │
│ Transformer 结构详解 图解               │ 1.00   │ 1.00 │ 0.915 │ 4168    │
│ Common Crawl 数据集 介绍                │ 1.00   │ 1.00 │ 1.000 │ 5740    │
│ 小米 SU7 最新消息                       │ 1.00   │ 1.00 │ 0.875 │ 3859    │
│ vector database benchmark comparison    │ 0.00   │ 0.00 │ 0.000 │ 6593    │
│ 糖尿病 饮食 注意事项                    │ 0.40   │ 0.50 │ 0.693 │ 3066    │
│ pandas merge 用法                       │ 0.00   │ 0.00 │ 0.000 │ 4943    │
│ HN 上关于 Arc browser 的讨论            │ 0.40   │ 1.00 │ 1.000 │ 5136    │
│ stable diffusion webui github           │ 0.50   │ 1.00 │ 1.000 │ 6131    │
└─────────────────────────────────────────┴────────┴──────┴───────┴─────────┘

评测完成。

Script done on 2026-12-09 10:24:36+08:00 [COMMAND_EXIT_CODE="0"]
