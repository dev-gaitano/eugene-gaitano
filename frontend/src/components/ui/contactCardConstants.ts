// Base fixed pitch to keep card facing forward
export const ROTATION_X = Math.PI / 2;

export interface CardRotation {
  x: number;
  y: number;
  z: number;
}

export const DESKTOP_ROTATION: CardRotation = {
  x: ROTATION_X,
  y: 12 * (Math.PI / 180),
  z: 0,
};

export const MOBILE_ROTATION: CardRotation = {
  x: ROTATION_X,
  y: 0,
  z: 0,
};
