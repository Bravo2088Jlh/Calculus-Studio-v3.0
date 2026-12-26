import { Link } from 'react-router-dom'

export function ContentQualityNote({ className = '' }: { className?: string }) {
  return (
    <p className={`text-[12px] leading-5 text-ink-faint ${className}`}>
      内容按教材与课件体系整理，经程序校验和数学复核，尚未经过专业教师全量独立审校，AI 辅助内容可能存在错误。
      <Link to="/about" className="cs-focus rounded font-medium text-ink-mute underline-offset-2 hover:text-accent hover:underline">
        查看内容质量声明
      </Link>
    </p>
  )
}
