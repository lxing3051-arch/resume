/** 将完整 JD 和简历定制要求组合为可复制的 Prompt。 */
export function buildResumeMatchPrompt(opts: {
  companyName?: string
  position: string
  jdRaw: string
}): string {
  const { companyName, position, jdRaw } = opts
  const header = companyName ?
    `我在准备秋招，目标岗位：${position}（${companyName}）`
  : `我在准备秋招，目标岗位：${position}`

  return [
    '请根据以下招聘 JD，为我定制一份可以投递的中文简历。',
    '',
    header,
    '',
    '以下是招聘网页原始 JD：',
    '---',
    jdRaw.trim(),
    '---',
    '',
    '【母版和素材】',
    '如果我本次指定了 Word 母版，优先使用指定文件。否则，从当前项目的默认 Word 母版中选择与岗位方向最匹配的一份。只有找不到可用的 Word 母版时，才请我上传。',
    '可以跨母版和项目内的简历参考资料选用已确认的真实实习与项目经历。PDF 仅作内容参考，Word 排版以选定的母版为准。',
    '',
    '【定制要求】',
    '1. 根据完整 JD 识别岗位的业务场景、核心职责和能力要求。把最相关的真实经历和技能放在前面，调整条目顺序和表述，让招聘方快速看到我与岗位的匹配点。',
    '2. 每条经历尽量写清楚我负责什么、用了什么方法、产出了什么。保留可核实的指标，省略缺少依据的项目、职责、工具、成果和数据。',
    '3. 保留母版的字体、字号、页边距、栏目布局和页数，只修改文字内容，并对少量与岗位最相关的短语加粗。内容超出原版时优先精简文字。',
    '',
    '【核心信息】',
    '- 硕士就读时间统一为 2026.02–2027.07（预计）。',
    '- Good Gift Shop 实习时间统一为 2026.04–至今。',
    '- 项目经历年份统一为 2026 年。有明确月份的保留月份，缺少月份的只写 2026 年。',
    '- 如果母版中的旧日期与以上信息冲突，以这里的日期为准。',
    '',
    '【交付】',
    '先在聊天中给出完整的定制简历文字稿，供我审阅。只简短指出确实影响投递、需要我确认的信息。',
    '等我确认文字稿后，再生成可下载的 Word 文件（姓名_公司_岗位.docx）。交付前检查日期、事实、加粗格式和分页。',
  ].join('\n')
}

/** @deprecated 请使用 buildResumeMatchPrompt。 */
export const buildCursorProjectPrompt = buildResumeMatchPrompt
