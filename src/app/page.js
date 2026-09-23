'use client';
import { useState } from 'react';
import { mockOrders } from '../data/mockOrders';
import { AlertTriangle, HelpCircle, Package, ArrowLeft, PhoneCall, CheckCircle2, Clock } from 'lucide-react';
import Image from 'next/image';

export default function OrderTrackingPage() {
  const [activeScenario, setActiveScenario] = useState('DELAYED');
  const order = mockOrders[activeScenario];

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col items-center p-0 sm:p-6 font-sans">

      {/* State Switcher Tabs (Evaluator Easy Access) */}
      <div className="w-full max-w-[430px] bg-white p-3 shadow-md rounded-b-xl sm:rounded-xl mb-4 border border-slate-200">
        <p className="text-xs font-semibold text-slate-500 mb-2 uppercase tracking-wider text-center">
          Test Scenario Switcher
        </p>
        <div className="grid grid-cols-3 gap-1 bg-slate-100 p-1 rounded-lg text-xs font-medium">
          <button
            onClick={() => setActiveScenario('DELAYED')}
            className={`py-1.5 px-2 rounded-md transition-all ${activeScenario === 'DELAYED' ? 'bg-white text-amber-700 shadow-sm font-bold' : 'text-slate-600 hover:text-slate-900 cursor-pointer'
              }`}
          >
            1. Delayed
          </button>
          <button
            onClick={() => setActiveScenario('NOT_RECEIVED')}
            className={`py-1.5 px-2 rounded-md transition-all ${activeScenario === 'NOT_RECEIVED' ? 'bg-white text-red-700 shadow-sm font-bold' : 'text-slate-600 hover:text-slate-900 cursor-pointer'
              }`}
          >
            2. Missing
          </button>
          <button
            onClick={() => setActiveScenario('NO_TRACKING')}
            className={`py-1.5 px-2 rounded-md transition-all ${activeScenario === 'NO_TRACKING' ? 'bg-white text-blue-700 shadow-sm font-bold' : 'text-slate-600 hover:text-slate-900 cursor-pointer'
              }`}
          >
            3. No Track
          </button>
        </div>
      </div>

      {/* Mobile Screen Container */}
      <div className="w-full max-w-[430px] bg-white sm:rounded-3xl shadow-2xl border border-slate-200 overflow-hidden min-h-[750px] flex flex-col justify-between">

        {/* Header */}
        <div>
          <div className="flex items-center justify-between p-4 border-b border-slate-100 bg-white sticky top-0 z-10">
            {/* FIXED: Changed <Button> to <button> */}
            <button className="p-2 hover:bg-slate-100 rounded-full transition-colors">
              <ArrowLeft className="w-5 h-5 text-slate-700" />
            </button>
            <h1 className="font-bold text-slate-800 text-lg">Track Order</h1>
            <button className="p-2 hover:bg-slate-100 rounded-full transition-colors">
              <HelpCircle className="w-5 h-5 text-slate-500" />
            </button>
          </div>

          <div className="p-5 space-y-5">
            {/* Order ID & Status Header */}
            <div className="flex justify-between items-start">
              <div>
                <span className="text-xs font-medium text-slate-400">Order Reference</span>
                <h2 className="text-lg font-bold text-slate-900">{order.orderId}</h2>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${order.statusColor}`}>
                {order.status}
              </span>
            </div>

            {/* Alert Banner for Special Scenarios */}
            <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
              <p className="text-xs text-slate-600 leading-relaxed">{order.alertMessage}</p>
            </div>

            {/* Estimated Delivery Card */}
            <div className="bg-slate-900 text-white p-4 rounded-2xl flex items-center justify-between">
              <div>
                <p className="text-xs text-slate-400">Estimated Delivery</p>
                <p className="text-sm font-semibold text-emerald-400 mt-0.5">{order.estimatedDelivery}</p>
              </div>
              <Clock className="w-6 h-6 text-slate-400" />
            </div>

            {/* Dynamic Visual Timeline */}
            <div className="pt-2">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Delivery Progress</h3>

              {order.timeline.length === 0 ? (
                /* No Tracking State UI */
                <div className="text-center py-8 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
                  <Package className="w-10 h-10 text-slate-300 mx-auto mb-2 animate-bounce" />
                  <p className="text-sm font-semibold text-slate-700">Tracking Info Pending</p>
                  <p className="text-xs text-slate-400 max-w-[200px] mx-auto mt-1">
                    Details will appear once carrier scans the package.
                  </p>
                </div>
              ) : (
                /* FIXED: Timeline Line Position Classes */
                <div className="space-y-6 relative pl-3 before:absolute before:left-[17px] before:top-2 before:bottom-2 before:w-[2px] before:bg-slate-200">
                  {order.timeline.map((step, idx) => (
                    <div key={idx} className="relative flex items-start gap-4">
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 z-10 ${step.completed ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-400 border border-slate-300'
                        }`}>
                        {step.completed ? <CheckCircle2 className="w-4 h-4" /> : <div className="w-2 h-2 rounded-full bg-slate-300" />}
                      </div>
                      <div className="-mt-0.5">
                        <p className={`text-sm font-semibold ${step.current ? 'text-slate-900' : 'text-slate-500'}`}>
                          {step.label}
                        </p>
                        <p className="text-xs text-slate-400">{step.date}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Product Summary */}
            <div className="border-t border-slate-100 pt-4">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Items Summary</h3>
              {order.items.map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  {/* FIXED: Standardized Next Image Props */}
                  <Image
                    width={48}
                    height={48}
                    src={item.image}
                    alt={item.name}
                    className="w-12 h-12 rounded-lg object-cover border border-slate-200"
                  />
                  <div className="flex-1">
                    <p className="text-xs font-semibold text-slate-800 line-clamp-1">{item.name}</p>
                    <p className="text-xs text-slate-400">Qty: {item.qty}</p>
                  </div>
                  <p className="text-xs font-bold text-slate-900">{item.price}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Support & Action Buttons */}
        <div className="p-4 bg-slate-50 border-t border-slate-100 space-y-2">
          {activeScenario === 'NOT_RECEIVED' && (
            <button className="w-full bg-red-600 hover:bg-red-700 text-white text-xs font-bold py-3 rounded-xl transition-all shadow-md">
              Report Package Missing
            </button>
          )}
          <button className="w-full bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 text-xs font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition-all">
            <PhoneCall className="w-4 h-4" />
            Contact Customer Support
          </button>
        </div>

      </div>
    </div>
  );
}

