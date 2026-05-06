/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Play, ArrowRight, Info, CheckCircle, MapPin } from 'lucide-react';

interface TheoryViewProps {
  onStart: () => void;
}

export default function TheoryView({ onStart }: TheoryViewProps) {
  const verbs = [
    { name: 'Pagar', meaning: 'Վճարել', model: ['Pago', 'Pagas', 'Paga (Usted)', 'Paga', 'Pagamos', 'Pagan (Ustedes)', 'Pagan'] },
    { name: 'Comprar', meaning: 'Գնել', model: ['Compro', 'Compras', 'Compra (Usted)', 'Compra', 'Compramos', 'Compran (Ustedes)', 'Compran'] },
    { name: 'Abrir', meaning: 'Բացել', model: ['Abro', 'Abres', 'Abre (Usted)', 'Abre', 'Abrimos', 'Abren (Ustedes)', 'Abren'] },
    { name: 'Cerrar', meaning: 'Փակել (e->ie)', model: ['Cierro', 'Cierras', 'Cierra (Usted)', 'Cierra', 'Cerramos', 'Cierran (Ustedes)', 'Cierran'] },
    { name: 'Salir', meaning: 'Դուրս գալ', model: ['Salgo', 'Sales', 'Sale (Usted)', 'Sale', 'Salimos', 'Salen (Ustedes)', 'Salen'] },
    { name: 'Entrar', meaning: 'Մտնել', model: ['Entro', 'Entras', 'Entra (Usted)', 'Entra', 'Entramos', 'Entran (Ustedes)', 'Entran'] },
  ];

  const persons = ['Yo', 'Tú', 'Usted', 'Él / Ella', 'Nosotros', 'Ustedes', 'Ellos / Ellas'];

  return (
    <div className="max-w-4xl mx-auto py-8 px-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="lesson-card p-10 md:p-14"
      >
        <header className="text-center space-y-4 mb-12">
          <div className="w-20 h-20 bg-brand-indigo/10 rounded-3xl flex items-center justify-center mx-auto mb-6">
            <Info className="w-10 h-10 text-brand-indigo" />
          </div>
          <h2 className="text-4xl font-black text-slate-800 uppercase tracking-tight">
            Բայերի Խոնարհում
          </h2>
          <p className="text-slate-400 text-xl font-medium italic">
            Pagar, Comprar, Abrir, Cerrar, Salir, Entrar
          </p>
        </header>

        <section className="space-y-12">
          {verbs.map((v, i) => (
            <div key={i} className="space-y-6">
              <h3 className="theory-h3 flex items-center justify-between">
                <span>{v.name}</span>
                <span className="text-sm font-bold text-slate-400 uppercase tracking-widest">{v.meaning}</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
                {persons.map((p, idx) => (
                  <div key={idx} className="p-4 bg-slate-50 rounded-xl border border-slate-100 flex flex-col items-center">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{p}</span>
                    <span className={`text-xl font-black ${p.includes('Usted') ? 'text-brand-indigo' : 'text-slate-800'}`}>
                      {v.model[idx]}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </section>

        <div className="pt-16 text-center">
          <button 
            onClick={onStart}
            className="btn-primary w-full md:w-auto px-16 py-6 text-2xl flex items-center justify-center gap-4 group"
          >
            ՍԿՍԵԼ ԽԱՂԸ <Play className="w-8 h-8 fill-current group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </motion.div>
    </div>
  );
}
