'use client';

import React, { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import type { Item } from '@/db/schema/items';
import { createBillAction } from '@/lib/actions/billing';
import Button from '@/components/ui/Button';

interface BillCreatorProps {
  inventoryItems: Item[];
  counterNo: string;
}

interface BillingItem {
  item: Item;
  quantity: number;
}

export default function BillCreator({ inventoryItems, counterNo }: BillCreatorProps) {
  const router = useRouter();
  const [billingItems, setBillingItems] = useState<BillingItem[]>([]);
  const [discountStr, setDiscountStr] = useState<string>('0');
  const discount = parseFloat(discountStr) || 0;
  const [selectedItemId, setSelectedItemId] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const selectOptions = inventoryItems.filter((i) => i.availableQuantity > 0);

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedItemId) return;

    const item = inventoryItems.find((i) => i.id === selectedItemId);
    if (!item) return;

    const existingIndex = billingItems.findIndex((bi) => bi.item.id === item.id);

    if (existingIndex > -1) {
      const currentQty = billingItems[existingIndex].quantity;
      if (currentQty + 1 > item.availableQuantity) {
        setErrorMsg(
          `Cannot add more "${item.name}". Stock limit reached (${item.availableQuantity} available).`
        );
        return;
      }
      const updated = [...billingItems];
      updated[existingIndex].quantity += 1;
      setBillingItems(updated);
    } else {
      setBillingItems([...billingItems, { item, quantity: 1 }]);
    }

    setErrorMsg(null);
    setSelectedItemId('');
  };

  const handleQtyChange = (itemId: string, qty: number) => {
    const item = inventoryItems.find((i) => i.id === itemId);
    if (!item) return;

    if (qty <= 0) return;

    if (qty > item.availableQuantity) {
      setErrorMsg(
        `Cannot set quantity to ${qty} for "${item.name}". Stock limit is ${item.availableQuantity}.`
      );
      return;
    }

    const updated = billingItems.map((bi) => {
      if (bi.item.id === itemId) {
        return { ...bi, quantity: qty };
      }
      return bi;
    });

    setBillingItems(updated);
    setErrorMsg(null);
  };

  const handleRemoveItem = (itemId: string) => {
    setBillingItems(billingItems.filter((bi) => bi.item.id !== itemId));
    setErrorMsg(null);
  };

  // Calculations
  const subtotal = billingItems.reduce(
    (sum, bi) => sum + parseFloat(bi.item.price) * bi.quantity,
    0
  );

  const grandTotal = Math.max(0, subtotal - discount);

  const handleCheckout = () => {
    if (billingItems.length === 0) {
      setErrorMsg('Billing items list cannot be empty.');
      return;
    }

    if (discount < 0) {
      setErrorMsg('Discount cannot be negative.');
      return;
    }

    if (discount > subtotal) {
      setErrorMsg('Discount cannot exceed the subtotal.');
      return;
    }

    const payload = {
      discount,
      items: billingItems.map((bi) => ({
        itemId: bi.item.id,
        quantity: bi.quantity,
      })),
    };

    startTransition(async () => {
      const res = await createBillAction({ success: false }, payload);
      if (res.success && res.billId) {
        router.push(`/employee/billing/${res.billId}`);
      } else {
        setErrorMsg(res.message || 'Checkout failed.');
      }
    });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Left panel: Product Scanner & Bill summary */}
      <div className="lg:col-span-2 space-y-6">
        {/* Scanner Add Card */}
        <div className="bg-surface border border-border/80 shadow-sm rounded-card p-6">
          <form onSubmit={handleAddItem} className="flex gap-4 items-end">
            <div className="flex-1 space-y-1">
              <label
                htmlFor="scan-dropdown"
                className="text-[10px] font-bold text-muted uppercase tracking-wider"
              >
                Scan / Select Item
              </label>
              <select
                id="scan-dropdown"
                value={selectedItemId}
                onChange={(e) => setSelectedItemId(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-border bg-surface-2/30 text-fg text-sm transition-all focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
              >
                <option value="">-- Choose item --</option>
                {selectOptions.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name} (₹{parseFloat(item.price).toFixed(2)}) [{item.availableQuantity}{' '}
                    left]
                  </option>
                ))}
              </select>
            </div>
            <Button
              type="submit"
              disabled={!selectedItemId}
              variant="primary"
              className="py-2.5 px-6 font-semibold flex-shrink-0"
            >
              Add to Bill
            </Button>
          </form>
        </div>

        {/* Bill Items list */}
        <div className="bg-surface border border-border/80 shadow-card rounded-card overflow-hidden">
          <div className="px-6 py-4 bg-surface-2/30 border-b border-border/80 flex justify-between items-center">
            <h3 className="text-sm font-bold text-fg uppercase tracking-wider">
              Billing Items List
            </h3>
            <span className="text-xs text-muted font-medium">
              {billingItems.length} items added
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface-2/10 border-b border-border/80 text-[10px] font-bold text-fg uppercase tracking-wider">
                  <th className="px-6 py-3">Item</th>
                  <th className="px-6 py-3">Price</th>
                  <th className="px-6 py-3 w-32">Qty</th>
                  <th className="px-6 py-3">Total</th>
                  <th className="px-6 py-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/60 text-sm">
                {billingItems.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-6 py-10 text-center text-muted font-medium">
                      No items scanned yet. Use the selector above to add products.
                    </td>
                  </tr>
                ) : (
                  billingItems.map((bi) => {
                    const priceNum = parseFloat(bi.item.price);
                    const total = priceNum * bi.quantity;

                    return (
                      <tr key={bi.item.id} className="hover:bg-surface-2/10 transition-colors">
                        <td className="px-6 py-4 font-bold text-fg">{bi.item.name}</td>
                        <td className="px-6 py-4 text-muted">₹{priceNum.toFixed(2)}</td>
                        <td className="px-6 py-4">
                          <input
                            type="number"
                            min="1"
                            max={bi.item.availableQuantity}
                            value={bi.quantity}
                            onChange={(e) =>
                              handleQtyChange(bi.item.id, parseInt(e.target.value, 10))
                            }
                            className="w-20 px-2 py-1 rounded-lg border border-border bg-surface-2/30 text-fg text-center focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary"
                          />
                        </td>
                        <td className="px-6 py-4 font-semibold text-fg">₹{total.toFixed(2)}</td>
                        <td className="px-6 py-4 text-right">
                          <button
                            type="button"
                            onClick={() => handleRemoveItem(bi.item.id)}
                            className="text-red-500 hover:text-red-700 font-semibold text-xs"
                          >
                            Remove
                          </button>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Right panel: Totals calculation & Checkout Actions */}
      <div className="space-y-6">
        <div className="bg-surface border border-border/80 shadow-card rounded-card p-6 space-y-6">
          <div className="pb-4 border-b border-border/80">
            <h3 className="text-sm font-bold text-fg uppercase tracking-wider">
              Summary & Checkout
            </h3>
            <p className="text-xs text-muted mt-1">
              Registering checkout on Counter:{' '}
              <span className="font-bold text-fg">{counterNo}</span>
            </p>
          </div>

          {errorMsg && (
            <div className="p-3 rounded-lg bg-red-50 border border-red-100 text-xs text-red-600 font-medium flex gap-2 animate-slide-down">
              <span className="font-semibold">Error:</span>
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Pricing breakdown */}
          <div className="space-y-3 text-sm">
            <div className="flex justify-between items-center text-muted font-medium">
              <span>Subtotal</span>
              <span className="text-fg font-semibold">₹{subtotal.toFixed(2)}</span>
            </div>

            {/* Discount input */}
            <div className="space-y-1.5 pt-2">
              <label
                htmlFor="discount"
                className="text-xs font-semibold text-fg tracking-wider uppercase"
              >
                Flat Discount (₹)
              </label>
              <input
                id="discount"
                type="number"
                min="0"
                step="0.01"
                placeholder="0.00"
                value={discountStr}
                onChange={(e) => {
                  setDiscountStr(e.target.value);
                }}
                className="w-full px-4 py-2.5 rounded-xl border border-border bg-surface-2/30 text-fg text-sm transition-all focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
              />
            </div>

            <div className="pt-4 border-t border-border/80 flex justify-between items-center text-lg font-bold text-fg">
              <span>Grand Total</span>
              <span className="text-primary font-ibm text-2xl">₹{grandTotal.toFixed(2)}</span>
            </div>
          </div>

          <Button
            onClick={handleCheckout}
            disabled={isPending || billingItems.length === 0}
            variant="primary"
            className="w-full py-3 font-semibold mt-4"
          >
            {isPending ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                  />
                </svg>
                Processing...
              </span>
            ) : (
              'Complete Checkout'
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}
