import CounterModel from "../models/CounterModel";

class CounterViewModel {
  private model: CounterModel;

  constructor() {
    this.model = new CounterModel();
  }

  public increment(): number {
    this.model.increment();
    return this.model.getCount();
  }

  public decrement(): number {
    this.model.decrement();
    return this.model.getCount();
  }

  public getCount(): number {
    return this.model.getCount();
  }
}

export default new CounterViewModel();