import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { requireEmployee } from '@/services/auth';
import { getBillById } from '@/services/billing';
import PrintButton from '@/components/employee/PrintButton';

interface PageProps {
  params: {
    id: string;
  };
}

export default async function InvoicePage({ params }: PageProps) {
  await requireEmployee();
  const bill = await getBillById(params.id);

  if (!bill) {
    notFound();
  }

  const dateObj = new Date(bill.createdAt);
  const formattedDate = dateObj.toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
  const formattedTime = dateObj.toLocaleTimeString(undefined, {
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <div className="max-w-xl mx-auto space-y-6 py-4">
      {/* Back button & Action controls */}
      <div className="flex justify-between items-center print:hidden">
        <Link
          href="/employee"
          className="text-xs font-semibold text-muted hover:text-fg transition-colors flex items-center gap-1.5"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M10 19l-7-7m0 0l7-7m-7 7h18"
            />
          </svg>
          Back to Dashboard
        </Link>
        <div className="flex gap-2">
          <PrintButton />
          <Link
            href="/employee/billing/new"
            className="px-4 py-2 bg-primary text-white font-semibold text-xs rounded-lg hover:bg-primary-dark hover:shadow-glow active:scale-95 transition-all text-center flex items-center justify-center"
          >
            New Bill
          </Link>
        </div>
      </div>

      {/* Invoice Card */}
      <div className="print-bill-container bg-surface border border-border/80 shadow-card rounded-card p-8 space-y-6 print:border-none print:shadow-none print:p-0">
        {/* Invoice Header */}
        <div className="text-center pb-6 border-b border-dashed border-border space-y-2">
          <div className="inline-flex w-12 h-12 bg-primary/10 rounded-full items-center justify-center mb-1 text-primary">
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
              />
            </svg>
          </div>
          <h1 className="text-xl font-extrabold text-fg font-ibm uppercase tracking-wider">
            Smart Retail System
          </h1>
          <p className="text-[10px] text-muted uppercase tracking-widest font-bold">
            Customer Checkout Receipt
          </p>
        </div>

        {/* Invoice Meta details */}
        <div className="grid grid-cols-2 gap-4 text-xs">
          <div className="space-y-1">
            <p className="text-muted font-medium">Bill Number</p>
            <p className="font-bold text-fg">{bill.billNo}</p>
          </div>
          <div className="space-y-1 text-right">
            <p className="text-muted font-medium">Date & Time</p>
            <p className="font-bold text-fg">
              {formattedDate} {formattedTime}
            </p>
          </div>
          <div className="space-y-1">
            <p className="text-muted font-medium">Counter Number</p>
            <p className="font-bold text-fg">{bill.counter.counterNo}</p>
          </div>
          <div className="space-y-1 text-right">
            <p className="text-muted font-medium">Cashier / Operator</p>
            <p className="font-bold text-fg">{bill.employee.name}</p>
          </div>
        </div>

        {/* Invoice items list */}
        <div className="border-t border-b border-dashed border-border py-4">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="text-muted font-bold uppercase tracking-wider">
                <th className="pb-2">Description</th>
                <th className="pb-2 text-center w-12">Qty</th>
                <th className="pb-2 text-right w-20">Unit</th>
                <th className="pb-2 text-right w-24">Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/40 text-fg">
              {bill.items.map((entry) => {
                const priceNum = parseFloat(entry.price);
                const totalNum = parseFloat(entry.total);

                return (
                  <tr key={entry.id}>
                    <td className="py-2.5 font-bold">{entry.item.name}</td>
                    <td className="py-2.5 text-center font-medium">{entry.quantity}</td>
                    <td className="py-2.5 text-right text-muted font-medium">
                      ₹{priceNum.toFixed(2)}
                    </td>
                    <td className="py-2.5 text-right font-bold">₹{totalNum.toFixed(2)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Calculations breakdown */}
        <div className="space-y-2 text-xs pt-2">
          <div className="flex justify-between items-center text-muted font-medium">
            <span>Subtotal</span>
            <span className="font-semibold text-fg">₹{parseFloat(bill.subtotal).toFixed(2)}</span>
          </div>
          <div className="flex justify-between items-center text-muted font-medium">
            <span>Discount</span>
            <span className="font-semibold text-fg">-₹{parseFloat(bill.discount).toFixed(2)}</span>
          </div>
          <div className="flex justify-between items-center text-sm font-bold text-fg pt-2 border-t border-dashed border-border">
            <span>Grand Total</span>
            <span className="text-primary text-base font-ibm">
              ₹{parseFloat(bill.grandTotal).toFixed(2)}
            </span>
          </div>
        </div>

        {/* Footer receipt info */}
        <div className="text-center pt-6 border-t border-border space-y-1">
          <p className="text-xs font-bold text-fg">Thank You for Shopping!</p>
          <p className="text-[10px] text-muted font-medium">
            Please retain this receipt as proof of purchase.
          </p>
        </div>
      </div>
    </div>
  );
}
