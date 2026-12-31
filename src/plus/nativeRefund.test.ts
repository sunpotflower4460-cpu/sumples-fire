import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { PLUS_PRODUCT_ID } from './plusConstants';

describe('native one-time purchase and refund handling', () => {
  const swift = readFileSync(resolve(__dirname, '../../ios/App/App/PlusStorePlugin.swift'), 'utf-8');

  it('only offers the configured non-consumable, including for direct purchases', () => {
    expect(swift.match(/Self\.canOffer\(product\)/g)).toHaveLength(2);
    expect(swift).toContain(`static let defaultProductId = "${PLUS_PRODUCT_ID}"`);
    expect(swift).toContain('product.id == defaultProductId && product.type == .nonConsumable');
    expect(swift).not.toContain('.autoRenewable');
    expect(swift).not.toContain('targetEnvironment(simulator)');
  });

  it('tests the same single ¥800 product without subscriptions', () => {
    const fixture = JSON.parse(readFileSync(resolve(__dirname, '../../ios/App/Configuration.storekit'), 'utf-8'));
    expect(fixture.products).toMatchObject([
      { productID: PLUS_PRODUCT_ID, type: 'NonConsumable', displayPrice: '800' },
    ]);
    expect(fixture.subscriptionGroups).toEqual([]);
    expect(fixture.nonRenewingSubscriptions).toEqual([]);
  });

  it('keeps Plus after a refund only for a different valid transaction', () => {
    // The refunded transaction can still be listed when its update arrives.
    expect(swift).toContain('await PlusStorePlugin.ownsPurchase(besides: transaction)');
    expect(swift).toContain('other.id != revoked.id');
    expect(swift).toContain('other.revocationDate == nil');
  });
});
