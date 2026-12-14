export interface OverlayPosition {
  x: number;
  y: number;
}

export interface OverlayDimensions {
  width: number;
  height: number;
}

export interface OverlayBounds {
  position: OverlayPosition;
  dimensions: OverlayDimensions;
}

export interface OverlayDescriptor {
  readonly id: string;
  readonly name: string;
  readonly visible: boolean;
  readonly bounds: OverlayBounds;
}
