// src/typings/circletype.d.ts
declare module 'circletype' {
  export default class CircleType {
    constructor(elem: HTMLElement, splitter?: (text: string) => string[]);
    radius(value: number): CircleType;
    radius(): number;
    fullCircle(): CircleType;
    dir(value: number): CircleType;
    dir(): number;
    forceWidth(value: boolean): CircleType;
    forceWidth(): boolean;
    forceHeight(value: boolean): CircleType;
    forceHeight(): boolean;
    refresh(): CircleType;
    destroy(): CircleType;
  }
}