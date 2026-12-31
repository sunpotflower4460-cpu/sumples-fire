import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

describe('native refund handling', () => {
  const swift = readFileSync(resolve(__dirname, '../../ios/App/App/PlusStorePlugin.swift'), 'utf-8');

  it('does not offer an old lifetime SKU on device, even through a direct purchase call', () => {
    expect(swift.match(/Self\.canOffer\(product\)/g)).toHaveLength(2);
    expect(swift).toContain('return product.type == .autoRenewable');
    expect(swift.replace(/#if targetEnvironment\(simulator\)[\s\S]*?#endif/g, '')).not.toContain('.nonConsumable');
  });

  it('keeps Plus after a refund only for a different valid transaction', () => {
    // The refunded transaction can still be listed when its update arrives.
    expect(swift).toContain('await PlusStorePlugin.ownsPurchase(besides: transaction)');
    expect(swift).toContain('other.id != revoked.id');
    expect(swift).toContain('other.revocationDate == nil');
  });
});
