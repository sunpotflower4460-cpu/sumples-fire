/**
 * Short centred Japanese copy can wrap with one or two characters left alone on
 * the last line ("です" / "。"). Keeping the closing phrase together moves the
 * break to the separator before it, without changing the text itself.
 */
export function KeepTail({ text, after }: { text: string; after: string }) {
  const cut = text.lastIndexOf(after) + after.length;
  return (
    <>
      {text.slice(0, cut)}
      <span className="jp-keep">{text.slice(cut)}</span>
    </>
  );
}
