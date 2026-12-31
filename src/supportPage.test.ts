import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

describe('support page contact guidance', () => {
  const supportHtml = readFileSync(resolve(__dirname, '../public/support.html'), 'utf-8');

  it('offers an email contact without a GitHub account and shows the recipient', () => {
    expect(supportHtml).toContain('href="mailto:forestinfarm@outlook.jp">forestinfarm@outlook.jp</a>');
  });

  it('links to the public support channel and explains that posts are public', () => {
    expect(supportHtml).toContain('https://github.com/sunpotflower4460-cpu/sumples-fire/issues');
    expect(supportHtml).toContain('投稿は公開される');
  });

  it('explains ad removal and links to Apple for management and billing', () => {
    expect(supportHtml).toContain('Plus の利用期間中は広告が表示されません');
    expect(supportHtml).not.toContain('買い切り');
    expect(supportHtml).toContain('https://apps.apple.com/account/subscriptions');
    expect(supportHtml).toContain('https://www.apple.com/legal/internet-services/itunes/dev/stdeula/');
    expect(supportHtml).toContain('購入を復元');
    expect(supportHtml).toContain('https://support.apple.com/ja-jp/billing');
  });
});
