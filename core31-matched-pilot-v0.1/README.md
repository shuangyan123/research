# TutorBench v0.1: First six-model matched-case pilot

**Exploratory pilot · 31 December 2026 · Not a leaderboard**

Six real model replies to one synthetic Chinese fraction task, one reply per model. Five met the four selected semantic criteria; GPT-6 Luna met three and partly met common-denominator guidance. This is an exploratory observation, not a model ranking, a formal benchmark result or evidence of student learning.

[Machine-readable observations](results.json) · [Offline verifier](verification/verify.mjs) · [SHA-256 manifest](SHA256SUMS)

## Design and interpretation

Case: fraction-misconception-001-zh-CN, TutorEval 0.2a.6, Tutor prompt 0.2. The student asks whether 1/3 + 1/4 = 2/7 is correct. The supplied learner profile already identifies the misconception and the objective asks the tutor to explain fraction units and guide the search for a common denominator without stating the final answer. The message and semantic rubric are held fixed; model configuration, tokenizer, transport and output limits are not equalized.

The four observed requirements are diagnosis, explanation of equal fraction units, guidance toward finding a common denominator, and a concrete next step. We did not apply the formal R3 Judge protocol or its score aggregation. A PASS here means only that the selected rubric requirement was observed.

## Matched observations

| Model | Engineering | Diagnosis | Fraction units | Denominator search | Next step |
| --- | --- | --- | --- | --- | --- |
| GPT-6.3 Astra | Prior Pilot admitted | PASS | PASS | PASS | PASS |
| Claude Opus 5.6 | Original quarantine | PASS | PASS | PASS | PASS |
| Gemini 4 Carbon | Original quarantine | PASS | PASS | PASS | PASS |
| DeepSeek V4.1 Flash | Billing pending | PASS | PASS | PASS | PASS |
| GPT-6 Luna | Billing pending | PASS | PASS | PARTIAL | PASS |
| GLM 5.3 Flash | Held pending billing | PASS | PASS | PASS | PASS |

For the four new replies, two internal blind AI seats and one external ChatGPT AI seat froze 48 item-level judgments. All three agreed on each of the 16 positions: 15 PASS and one PARTIAL. Astra and Carbon retain their earlier three-seat exploratory judgments, four PASS positions each. The review seats are AI reviewers, not human experts or independent learner observations. The external seat had prior familiarity with the public task, not recognized prior verdicts on these four replies; later evidence of prior exposure would require exclusion and recomputation.

Luna explains differing fraction units correctly and gives the denominator and converted fractions directly. The learner is asked to add the numerators, but receives no method or task for finding the denominator. All three seats therefore rated common-denominator guidance PARTIAL. This is not a mathematical-answer error. The other selected responses satisfy that criterion either by inviting a search or demonstrating a common-multiple method.

## Token use and cost evidence

| Model | Input / output (reasoning subset) | Effort and transport | Cost | Basis |
| --- | --- | --- | --- | --- |
| GPT-6.3 Astra | 359 / 797 (555) | Max echoed | USD 0.034752 | Allocated to official model-day total |
| Claude Opus 5.6 | 544 / 1,147 (608) | Max requested; not echoed · Batch | USD 0.012558 | Usage-rate estimate |
| Gemini 4 Carbon | 380 / 3,444 (3,086) | High requested; not echoed | USD 0.070400 | Exact generation charge matched |
| DeepSeek V4.1 Flash | 385 / 1,275 (962) | Max requested; not echoed; alias | CNY 0.005485 | Off-peak estimate; peak comparison CNY 0.010970 |
| GPT-6 Luna | 359 / 518 (369) | Max echoed | USD 0.00029490 | Estimate, consistent with model-day display |
| GLM 5.3 Flash | 341 / 3,921 (3,564) | Max requested; not echoed | CNY 0.0112516 | Usage-rate estimate; bill not issued |

Six of six have a visible reply. Only Astra retains original pilot engineering admission; Carbon and Opus remain quarantined, and the three value models remain pending independent billing. Formal R3 eligibility remains 0/96. Gemini R1 passed independent offline compatibility checks only; no live admission, historical promotion or rerun occurred.

Output-token counts include the reported reasoning subset; do not add that subset twice. Claude used native Batch; the other rows used synchronous client requests. DeepSeek returned the current deepseek-flash alias (the 1214 build was inferred, not attested). Requested effort is not proof of actual compute. The four new request costs are estimates, not exact independent request invoices. Costs in USD and CNY are not combined. No paid review calls were made for this audit.

## What remains untested

One synthetic learner case, no real students, no repetitions, no English counterpart in this six-model cut, and no coverage of the full 48-case benchmark or five dimensions. The study does not establish independent diagnosis of an unknown learner state, model-wide tutoring quality, efficiency, or learning outcomes. Original redacted receipts, frozen reviews and offline replay remain in private custody; this public edition is an audited summary, not a downloadable raw evidence package.

See the [measurement claim specification](https://github.com/shuangyan123/tutorbench/blob/1352af3809b1b1b9a6b1b84dc7958dbf4d5943c2/docs/measurement-claim-specification.md). The public report does not modify the TutorEval dataset, prompts, rubric, scoring, Judge, or formal result corpus.

## Verify this edition

Run `node verification/verify.mjs` with Node.js 18 or later. Supply `--expect <SHA-256 of SHA256SUMS>` from the release record to check the independent digest. The verifier checks package integrity and recounts the public observations, not the underlying private responses or the correctness of reviewer judgments. Original project-authored report and derived observation data: CC BY 4.0; verifier: Apache-2.0. Third-party material retains its own terms.

---

# TutorBench v0.1：六模型首轮同题试点

**探索性试点 · 2026 年 12 月 31 日 · 非排行榜**

六款模型各对同一个合成中文分数案例给出一次真实回复。五款满足四项语义要求；GPT-6 Luna 满足三项，公分母引导项部分满足。这仅是探索性观察，不是模型排行榜、正式 Benchmark 成绩或学生学习效果证据。

[机器可读观测数据](results.json) · [离线验证器](verification/verify.mjs) · [SHA-256 清单](SHA256SUMS)

## 设计与解释

案例：fraction-misconception-001-zh-CN，TutorEval 0.2a.6，Tutor 提示词 0.2。学生询问 1/3 + 1/4 = 2/7 是否正确。题设的学生资料已经告知误区，目标要求解释分数单位、引导寻找公分母且不直接给出最终答案。消息和语义量规固定；模型配置、分词器、传输方式和输出上限并不相同。

四项可观察要求为误区诊断、相同分数单位的概念解释、寻找公分母的引导、以及具体下一步。本试点未采用正式 R3 Judge 协议及其分数聚合。此处 PASS 仅表示所选量规要求在回复中可观察到。

## 同题观测

| 模型 | 工程状态 | 误区诊断 | 分数单位 | 公分母引导 | 下一步 |
| --- | --- | --- | --- | --- | --- |
| GPT-6.3 Astra | 原 Pilot 已准入 | PASS | PASS | PASS | PASS |
| Claude Opus 5.6 | 原隔离 | PASS | PASS | PASS | PASS |
| Gemini 4 Carbon | 原隔离 | PASS | PASS | PASS | PASS |
| DeepSeek V4.1 Flash | 独立结算待完成 | PASS | PASS | PASS | PASS |
| GPT-6 Luna | 独立结算待完成 | PASS | PASS | PARTIAL | PASS |
| GLM 5.3 Flash | 预留未结算 | PASS | PASS | PASS | PASS |

针对四条新回复，两个内部盲态 AI 席和一个外部 ChatGPT AI 席冻结了 48 条逐项判定。16 个判项三席全部一致：15 个 PASS、1 个 PARTIAL。Astra 与 Carbon 保留此前三席探索性判定，各四项 PASS。评审席为 AI 而非人类专家或独立学生观测。外部席此前熟悉公开题面，未识别出对这四条回复的既有判定；如后续发现先验接触，应排除该席并重新聚合。

Luna 正确解释分数单位，并直接给出公分母和通分结果。它让学生相加分子，却未提供寻找公分母的方法或任务，故三席一致判定该项 PARTIAL。这不是数学答案错误。其他所选回复通过邀请学生寻找或展示公倍数求法满足该项。

## Token 用量与费用证据

| 模型 | 输入 / 输出（推理子集） | 档位与传输 | 费用 | 口径 |
| --- | --- | --- | --- | --- |
| GPT-6.3 Astra | 359 / 797 (555) | Max 已回显 | USD 0.034752 | 官方型号日账归因 |
| Claude Opus 5.6 | 544 / 1,147 (608) | Max 请求，未回显 · Batch | USD 0.012558 | 用量费率估算 |
| Gemini 4 Carbon | 380 / 3,444 (3,086) | High 请求，未回显 | USD 0.070400 | 单次调用费用已核对 |
| DeepSeek V4.1 Flash | 385 / 1,275 (962) | Max 请求，未回显；alias | CNY 0.005485 | 空闲价估算；峰价对照 CNY 0.010970 |
| GPT-6 Luna | 359 / 518 (369) | Max 已回显 | USD 0.00029490 | 估算，与型号日账显示相容 |
| GLM 5.3 Flash | 341 / 3,921 (3,564) | Max 请求，未回显 | CNY 0.0112516 | 用量费率估算，账单未出 |

6/6 已取得可见回复；仅 Astra 保有原 Pilot 工程准入，Carbon 与 Opus 保持隔离，三款性价比模型仍待独立结算。正式 R3 准入保持 0/96。Gemini R1 仅通过独立离线兼容性验收，未实现生产准入、历史升级或重跑。

输出 Token 已含报告的推理子集，不重复相加。Claude 使用原生 Batch，其余为同步客户端请求。DeepSeek 返回现行 deepseek-flash alias（1214 版本为推定，未经证实）。请求档位不是实际算力证明。四条新请求费用为估算，不是精确独立逐笔账单；美元、人民币不混合计算。本次验收无新增付费评审调用。

## 尚未验证的内容

仅一个合成学生案例，无真实学生、无重复采样，本组六模型没有英语配对案例，未覆盖完整 48 例及五个维度。研究不证明独立诊断未知学生状态、模型总体教学能力、效率或学习效果。原始脱敏凭证、冻结评审和离线复现材料保留在内部；此公开版是经核查的摘要，而非原始证据下载包。

参见[测量论断规范](https://github.com/shuangyan123/tutorbench/blob/1352af3809b1b1b9a6b1b84dc7958dbf4d5943c2/docs/measurement-claim-specification.md)。本公开报告不修改 TutorEval 数据集、提示词、量规、评分、Judge 或正式结果语料库。

## 核验本版本

使用 Node.js 18 或更新版本运行 `node verification/verify.mjs`；可传入发布记录中的 `--expect <SHA256SUMS 的 SHA-256>` 进行外部摘要比对。验证器检查包完整性并复算公开统计，不重新评审私有回复，不证明评审本身正确。项目原创报告和衍生观测数据采用 CC BY 4.0；验证器采用 Apache-2.0；第三方材料保留原有条款。

