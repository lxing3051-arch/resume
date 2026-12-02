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
    '其他 Word 母版和项目内的 PDF 等简历资料仅作为事实依据，用于完善所选 Word 母版中已有条目的描述。',
    '',
    '【定制要求】',
    '1. 严格按照所选 Word 母版原有的栏目、经历、项目和技能逐项输出，保留每一项及其名称和顺序。根据完整 JD 的业务场景、核心职责和能力要求，只改写已有条目的描述。',
    '2. 经历描述尽量写清楚我负责的工作、采用的方法和实际产出。职责、工具、成果和指标均以可核实的资料为依据。',
    '3. 保留母版的字体、字号、页边距、栏目布局和页数，在描述中对少量与岗位最相关的短语加粗。内容超出原版时优先精简描述。',
    '',
    '【核心信息】',
    '- 硕士就读时间统一为 2026.02–2027.07（预计）。',
    '- Good Gift Shop 实习时间统一为 2026.04–至今。',
    '- 项目经历年份以 2026 年为准，母版中已写为 2026 年的保留原日期，月份按母版保留。',
    '- 如果母版中的旧日期与以上信息冲突，以这里的日期为准。',
    '',
    '【交付】',
    '先在聊天中给出完整的定制简历文字稿，供我审阅。只简短指出确实影响投递、需要我确认的信息。',
    '等我确认文字稿后，再生成可下载的 Word 文件（姓名_公司_岗位.docx）。交付前检查日期、事实、加粗格式和分页。',
  ].join('\n')
}

/** @deprecated 请使用 buildResumeMatchPrompt。 */
export const buildCursorProjectPrompt = buildResumeMatchPrompt
