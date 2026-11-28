import { Order } from '../types/Order';
import { hasCustomDesignFile } from '../utils/imageUtils';

export const defaultCustomDesignKeywords = [
  'Customised',
  'Customized',
  'Personalised',
  'Personalized',
  'Custom',
  'Bespoke',
];

export interface MissingDesignOrder {
  orderNumber: string;
  veeqoOrderId: number | undefined;
  itemTitle: string;
}

/**
 * Check whether an item title marks the order as a custom order by matching
 * any keyword as a whole word, case-insensitively. Blank titles are non-custom.
 */
export function isCustomTitle(itemName: string | undefined, keywords: string[]): boolean {
  if (!itemName) return false;

  const lowerTitle = itemName.toLowerCase();

  return keywords.some(keyword => {
    const kw = keyword.trim().toLowerCase();
    if (!kw) return false;
    const escaped = kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return new RegExp(`\\b${escaped}\\b`, 'i').test(lowerTitle);
  });
}

/**
 * Find custom orders (identified by item title keywords) that have no design
 * file in the custom design folder. Uses the cached folder listing, so this
 * is fast and performs no file reads.
 */
export async function findMissingCustomDesignOrders(
  orders: Order[],
  customDesignFolderHandle: FileSystemDirectoryHandle,
  keywords: string[]
): Promise<MissingDesignOrder[]> {
  // Group order rows by order number (multi-item orders share an order number)
  const groups = new Map<string, Order[]>();
  for (const order of orders) {
    if (!order.veeqoOrderId) continue;
    const group = groups.get(order.orderNumber) || [];
    group.push(order);
    groups.set(order.orderNumber, group);
  }

  const missing: MissingDesignOrder[] = [];

  for (const [, items] of groups) {
    const customItems = items.filter(order => isCustomTitle(order.itemName, keywords));
    if (customItems.length === 0) continue;

    if (items.length > 1) {
      // Grouped/multi-item order: each custom item needs its position file
      for (const item of customItems) {
        const itemPosition = items.indexOf(item) + 1;
        const found = await hasCustomDesignFile(
          customDesignFolderHandle,
          item.veeqoOrderId!,
          itemPosition,
          item.quantity
        );
        if (!found) {
          missing.push({
            orderNumber: item.orderNumber,
            veeqoOrderId: item.veeqoOrderId,
            itemTitle: item.itemName || '',
          });
        }
      }
    } else {
      // Single-item order: main file (or quantity files for multi-quantity)
      const item = customItems[0];
      const found = await hasCustomDesignFile(
        customDesignFolderHandle,
        item.veeqoOrderId!,
        undefined,
        item.quantity
      );
      if (!found) {
        missing.push({
          orderNumber: item.orderNumber,
          veeqoOrderId: item.veeqoOrderId,
          itemTitle: item.itemName || '',
        });
      }
    }
  }

  return missing;
}
