export interface VehicleChoice {
  year: number | null;
  make: string;
  makeIsOther: boolean;
  model: string;
  modelIsOther: boolean;
  sizeId: string | null;
  showSizes: boolean;
}

/** A listed make replaces the previous make and its model. */
export function chooseListedMake<T extends VehicleChoice>(vehicle: T, make: string): T {
  return {
    ...vehicle,
    make,
    makeIsOther: false,
    model: '',
    modelIsOther: false,
    sizeId: null,
    showSizes: false,
  };
}

/**
 * A new year keeps the make. The model stays until the model list for that
 * year says it is not offered.
 */
export function chooseYear<T extends VehicleChoice>(vehicle: T, year: number): T {
  return { ...vehicle, year };
}

/** Drop a listed model that the year does not offer. Typed models stay. */
export function reconcileLoadedModels<T extends VehicleChoice>(
  vehicle: T,
  models: readonly string[],
): T {
  if (vehicle.modelIsOther || !vehicle.model.trim()) return vehicle;
  if (models.includes(vehicle.model)) return vehicle;
  return {
    ...vehicle,
    model: '',
    modelIsOther: false,
    sizeId: null,
    showSizes: false,
  };
}
