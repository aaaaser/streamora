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

export type OverlayStatus = 'inactive' | 'draft';

export type OverlayItemType = 'generic';

export interface OverlayDescriptor {
  readonly id: string;
  readonly name: string;
  readonly visible: boolean;
  readonly bounds: OverlayBounds;
  readonly type?: OverlayItemType;
  readonly status?: OverlayStatus;
}
