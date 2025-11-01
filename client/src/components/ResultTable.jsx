import { CreditCard, Hash, Calendar, Clock } from "lucide-react";

const ResultTable = ({ data }) => {
  if (!data) return null;

  return (
    <div className="w-full mt-16">
      <div className="text-center mb-8">
        <h3 className="text-3xl font-bold mb-2">Analysis Complete</h3>
        <p className="text-base-content/70">
          Successfully extracted data from your credit card statement
        </p>
      </div>

      <div className="glass-card rounded-2xl p-6 transition-transform duration-300 hover:scale-105">
        <div className="flex items-start justify-between mb-4">
          <div>
            <p className="text-xs text-base-content/60 mb-1 uppercase tracking-wide">
              {data.provider}
            </p>
            <h4 className="text-xl font-bold">Credit Card Statement</h4>
          </div>
          <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
            <CreditCard className="w-6 h-6 text-primary" />
          </div>
        </div>

        <div className="space-y-3 mb-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-base-200 rounded-lg flex items-center justify-center">
              <Hash className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs text-base-content/60">Card Number</p>
              <p className="text-sm font-mono font-semibold">
                •••• •••• •••• {data.card_last4}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-base-200 rounded-lg flex items-center justify-center">
              <Calendar className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs text-base-content/60">Statement Date</p>
              <p className="text-sm font-medium">{data.statement_date}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-base-200 rounded-lg flex items-center justify-center">
              <Clock className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs text-base-content/60">Payment Due Date</p>
              <p className="text-sm font-medium">{data.payment_due_date}</p>
            </div>
          </div>
        </div>

        <div className="border-t border-base-content/10 pt-4 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm text-base-content/60">
              Total Amount Due
            </span>
            <span className="text-xl font-bold text-error">
              ₹{data.total_dues}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-xs text-base-content/50">Minimum Due</span>
            <span className="text-sm font-semibold text-base-content/70">
              ₹{data.minimum_amount_due}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResultTable;
