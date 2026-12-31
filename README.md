# Teachometry research

Published research editions from [Teachometry](https://teachometry.com). Each study sits in a folder of its own, with its report, its data, its evidence and a verifier that checks every byte offline.

A released study folder is never edited. A correction is published as a new edition, and the old one stays, unless privacy, security, legal reasons or third-party rights require withdrawing it.

## Editions

| Study | Folder | Edition | Tag |
|---|---|---|---|
| RESEARCH-006 · Learning features in three AI products | [`ai-learning-features-2026/`](ai-learning-features-2026/README.md) | v1.1 public edition p1 | `research-006-v1.1-p1` |
| RESEARCH-009 · TutorBench six-model matched-case pilot | [`core31-matched-pilot-v0.1/`](core31-matched-pilot-v0.1/README.md) | v0.1 exploratory pre-release | [`core31-matched-pilot-v0.1`](https://github.com/shuangyan123/research/releases/tag/core31-matched-pilot-v0.1) |

Each edition has a release record in [`releases/`](releases/): the tag, the commit it points to, the release date, and the SHA-256 of the folder's `SHA256SUMS`, of the ZIP attached to the GitHub Release and of the verifier. The record names the tagged commit, so it is added in the commit after the tag. A copy of a study that does not match a release record is not a release.

## Exploratory pilot (public pre-release)

- [TutorBench v0.1 · Six-model matched-case pilot](core31-matched-pilot-v0.1/README.md) — one synthetic Chinese fraction task, six real responses, four semantic criteria. Includes the machine-readable observation matrix and offline verifier. Not a leaderboard or formal benchmark score. [Published pre-release](https://github.com/shuangyan123/research/releases/tag/core31-matched-pilot-v0.1) · [Release record](releases/core31-matched-pilot-v0.1.json). The ZIP's expected digest is from the locally verified package; independent remote byte comparison is pending.

## Checking an edition

You need Node.js 22 or later. The verifier needs no network and no dependencies.

1. Download the ZIP from the edition's GitHub Release, and compare its SHA-256 with `zip_sha256` in the release record.
2. Unpack it into an empty folder.
3. Take the verifier at the tagged commit named in the record: `verifier_path` when present, otherwise `tools/archive-evidence/verify-template.mjs`. Compare its SHA-256 with `verifier_sha256` and run it from outside the study. For RESEARCH-006:

```sh
node verify-template.mjs --study <unpacked folder>/ai-learning-features-2026 --expect <sums_sha256 from the record>
```

For the Core31 pilot, use its tagged `core31-matched-pilot-v0.1/verification/verify.mjs` with `--study <unpacked folder>/core31-matched-pilot-v0.1 --expect <sums_sha256 from the record>`. Each study's README describes its own checks. A verifier shipped inside a package alone cannot authenticate that package's origin.

These checks show that the bytes are the ones released and that the published statistics follow from the published matrix. They are not a peer review, and they do not show that the coding or the conclusions are right.

## What else is here

| Path | What it is |
|---|---|
| `tools/archive-evidence/` | The pipeline that builds a study folder from an internal archive, and checks it: build, verifier, scan, ZIP, release checks. It needs the private policy, which is never published, so it cannot rebuild a study here; it is published so that its rules can be read |
| `tools/claims/` | The claims-table checker, and the script that wrote the RESEARCH-006 table's expected values from the published data |
| `LICENSES.md`, `LICENSES/` | Which licence covers what, and the licence texts |

## Corrections

Open an issue, or send a pull request, and say which kind of problem it is: a coding dispute, a factual or transcription error, a statistical error, a privacy or licence problem, citation and attribution, or something else. For anything involving personal information, please use the contact route on teachometry.com rather than a public issue.

## Licences

See [LICENSES.md](LICENSES.md). In short: Teachometry's original text and data, CC BY 4.0; scripts, Apache-2.0; third-party material keeps its own terms.

---

# Teachometry 研究

[Teachometry](https://teachometry.com) 已发布的研究版本。每项研究单独一个文件夹，包含报告、数据、证据，以及能离线逐字节核验的验证器。

已发布的研究文件夹不再改动。纠错以新版本发布，旧版本保留，除非隐私、安全、法律原因或第三方权利要求撤下。

## 版本

| 研究 | 文件夹 | 版本 | 标签 |
|---|---|---|---|
| RESEARCH-006 · 三家 AI 产品的学习功能 | [`ai-learning-features-2026/`](ai-learning-features-2026/README.md) | v1.1 公开版 p1 | `research-006-v1.1-p1` |
| RESEARCH-009 · TutorBench 六模型同题试点 | [`core31-matched-pilot-v0.1/`](core31-matched-pilot-v0.1/README.md) | v0.1 探索性预发行版 | [`core31-matched-pilot-v0.1`](https://github.com/shuangyan123/research/releases/tag/core31-matched-pilot-v0.1) |

每个版本在 [`releases/`](releases/) 中有一份发布记录：标签、标签所指的提交、发布日期，以及文件夹 `SHA256SUMS`、GitHub Release 所附 ZIP 和验证器各自的 SHA-256。记录要写明打标签的提交，所以它在标签之后的下一次提交中加入。与发布记录对不上的研究副本不是正式发布。

## 探索性试点（已公开预发行）

- [TutorBench v0.1 · 六模型首轮同题试点](core31-matched-pilot-v0.1/README.md) — 一个合成中文分数案例、六条真实回复、四项语义要求，附机器可读观测数据和离线验证器。不是排行榜或正式 Benchmark 成绩。[公开预发行版](https://github.com/shuangyan123/research/releases/tag/core31-matched-pilot-v0.1) · [发布记录](releases/core31-matched-pilot-v0.1.json)。ZIP 的预期摘要来自已核验的本地包；远端逐字节独立核对尚待完成。

## 自行核验

需要 Node.js 22 或更高版本。验证器不需要联网，也没有任何依赖。

1. 从该版本的 GitHub Release 下载 ZIP，把它的 SHA-256 与发布记录中的 `zip_sha256` 对照。
2. 解压到一个空文件夹。
3. 从记录所指标签提交取出核验器；有 `verifier_path` 时使用对应路径，否则用 `tools/archive-evidence/verify-template.mjs`。将其 SHA-256 与 `verifier_sha256` 对照，然后在研究文件夹之外运行。以 RESEARCH-006 为例：

```sh
node verify-template.mjs --study <解压目录>/ai-learning-features-2026 --expect <记录中的 sums_sha256>
```

Core31 试点使用标签提交中的 `core31-matched-pilot-v0.1/verification/verify.mjs`，参数为 `--study <解压目录>/core31-matched-pilot-v0.1 --expect <记录中的 sums_sha256>`。各研究的 README 说明其自身核验步骤。随包附带的验证器无法独立认证该包的来源。

这些检查说明字节与发布时一致、公布的统计能从公布的矩阵算出。它们不是同行评审，也不能说明编码或结论正确。

## 其他内容

| 路径 | 内容 |
|---|---|
| `tools/archive-evidence/` | 从内部归档构建研究文件夹并加以检查的流程：构建、验证器、扫描、ZIP、发布检查。构建需要私密策略，私密策略从不公开，所以在这里无法重建研究；公开它是为了让规则可读 |
| `tools/claims/` | 论断表检查器，以及根据公开数据写出 RESEARCH-006 论断表期望值的脚本 |
| `LICENSES.md`、`LICENSES/` | 各类材料适用的许可及许可全文 |

## 纠错

请提交 Issue 或直接提 PR，并注明属于哪一类：编码异议、事实或转录错误、统计错误、隐私或许可问题、引用与署名，或其他。涉及个人信息的问题，请通过 teachometry.com 上的联系方式告知，不要在公开 Issue 中复述。

## 许可

见 [LICENSES.md](LICENSES.md)。简言之：Teachometry 的原创文字与数据采用 CC BY 4.0；脚本采用 Apache-2.0；第三方材料按其原有条款。
