import DATA from '../data/silhouettes.json';

/** Formes découpées dans les illustrations : numéro du skin, puis cadrage (centre x, centre y, agrandissement). */
export type Shape = [num: number, x: number, y: number, zoom: number];
const SHAPES = DATA as unknown as Record<string, Shape[]>;
export const shapesOf = (id: string): Shape[] => SHAPES[id] ?? [];
export const shapeUrl = (id: string, num: number) => `${import.meta.env.BASE_URL}sil/${id}_${num}.webp`;
