export class Workout {
  constructor(dayNumber, label, steps) {
    this._dayNumber = dayNumber;
    this._label = label;
    this._steps = steps;
  }
 getStep(index) { return this._steps[index] ?? null}
  getTotal(){/*TODO*/ return 0;}
}
