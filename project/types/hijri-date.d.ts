declare module 'hijri-date' {
  export default class HijriDate {
    constructor(date?: Date | string);
    getDate(): number;
    getMonth(): number;
    getFullYear(): number;
  }
}
