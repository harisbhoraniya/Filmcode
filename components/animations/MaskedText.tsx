type Props = { children: string; by?: "word" | "letter" }

// Render the masks in React so route changes and hydration share the same markup.
export default function MaskedText({ children, by = "letter" }: Props) {
  const parts = by === "letter" ? Array.from(children) : children.split(/(\s+)/)
  return parts.map((part, index) =>
    !part || /\s/.test(part) ? (
      part
    ) : (
      <span key={index} className="inline-block overflow-clip align-top">
        <span data-mask className="inline-block">
          {part}
        </span>
      </span>
    )
  )
}
