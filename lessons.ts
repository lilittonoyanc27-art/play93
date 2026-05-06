/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Lesson, ExerciseType } from './types';

export const VERBS_LESSON: Lesson = {
  id: 'common-verbs-battle',
  title: 'Առօրյա Բայեր',
  description: 'Սովորիր pagar, comprar, abrir, cerrar, salir և entrar բայերը:',
  progress: 0,
  exercises: [
    { id: 'v1', type: ExerciseType.MULTIPLE_CHOICE, question: 'Ես վճարում եմ (Pagar)', options: ['Yo pago', 'Yo pagas', 'Yo paga'], answer: 'Yo pago' },
    { id: 'v2', type: ExerciseType.MULTIPLE_CHOICE, question: 'Դուք (հարգ.) գնում եք (Comprar)', options: ['Usted compra', 'Usted compras', 'Usted compro'], answer: 'Usted compra' },
    { id: 'v3', type: ExerciseType.MULTIPLE_CHOICE, question: 'Մենք բացում ենք (Abrir)', options: ['Nosotros abrimos', 'Nosotros abren', 'Nosotros abro'], answer: 'Nosotros abrimos' },
    { id: 'v4', type: ExerciseType.MULTIPLE_CHOICE, question: 'Նա փակում է (Cerrar)', options: ['Él cierra', 'Él cerramos', 'Él cierran'], answer: 'Él cierra' },
    { id: 'v5', type: ExerciseType.MULTIPLE_CHOICE, question: 'Ես դուրս եմ գալիս (Salir)', options: ['Yo salgo', 'Yo sales', 'Yo sale'], answer: 'Yo salgo' },
    { id: 'v6', type: ExerciseType.MULTIPLE_CHOICE, question: 'Նրանք մտնում են (Entrar)', options: ['Ellos entran', 'Ellos entramos', 'Ellos entra'], answer: 'Ellos entran' },
    { id: 'v7', type: ExerciseType.MULTIPLE_CHOICE, question: 'Դու վճարում ես (Pagar)', options: ['Tú pagas', 'Tú pago', 'Tú pagan'], answer: 'Tú pagas' },
    { id: 'v8', type: ExerciseType.MULTIPLE_CHOICE, question: 'Դուք (հարգ.) փակում եք (Cerrar)', options: ['Ustedes cierran', 'Ustedes cerramos', 'Ustedes cierra'], answer: 'Ustedes cierran' },
    { id: 'v9', type: ExerciseType.MULTIPLE_CHOICE, question: 'Նա դուրս է գալիս (Salir)', options: ['Ella sale', 'Ella salgo', 'Ella salen'], answer: 'Ella sale' },
    { id: 'v10', type: ExerciseType.MULTIPLE_CHOICE, question: 'Մենք գնում ենք (Comprar)', options: ['Nosotros compramos', 'Nosotros compro', 'Nosotros compran'], answer: 'Nosotros compramos' },
  ]
};
