import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { COPY } from '../plusCopy';
import { KeepTail } from './KeepTail';

const render = (text: string, after: string) => renderToStaticMarkup(createElement(KeepTail, { text, after }));

describe('KeepTail', () => {
  it('keeps the closing phrase of the Plus copy on one line', () => {
    expect(render(COPY.freeRemains, '、')).toBe(
      'タスクの追加・Fire・炭の記録は、<span class="jp-keep">これまでどおり無料です。</span>',
    );
    expect(render(COPY.catalogSummary, '・')).toContain(
      '<span class="jp-keep">月別と年間のふりかえり</span>',
    );
  });
});
