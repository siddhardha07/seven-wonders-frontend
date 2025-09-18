import { CARD_CONFIG, VISUAL_EFFECTS } from "../constants";
import type { GlobalMousePosition, RandomOffset } from "../interfaces/Actions";

export const calculateHoverScale = (currentWidth: number): number => {
  return CARD_CONFIG.TARGET_HOVER_WIDTH / currentWidth;
};

export const calculateExplosionScale = (
  currentWidth: number,
  influence: number
): number => {
  const scaleMultiplier = 0.8 + influence * 0.4;
  return (CARD_CONFIG.BASE_EXPLOSION_WIDTH * scaleMultiplier) / currentWidth;
};

export const calculateExplosionTransforms = (
  globalMousePosition: GlobalMousePosition,
  randomOffset: RandomOffset,
  influence: number
) => {
  const moveX =
    (globalMousePosition.x * 20 +
      randomOffset.x * CARD_CONFIG.EXPLOSION_FORCE) *
    influence;
  const moveY =
    (globalMousePosition.y * 15 +
      randomOffset.y * CARD_CONFIG.EXPLOSION_FORCE) *
    influence;
  const rotateX =
    (-globalMousePosition.y * CARD_CONFIG.ROTATION_CHAOS +
      randomOffset.rotateX) *
    influence;
  const rotateY =
    (globalMousePosition.x * CARD_CONFIG.ROTATION_CHAOS +
      randomOffset.rotateY) *
    influence;
  const rotateZ = randomOffset.rotateZ * influence;

  return { moveX, moveY, rotateX, rotateY, rotateZ };
};

const VISUAL_EFFECT_STYLES = {
  hovered: () => `
    saturate(${VISUAL_EFFECTS.SATURATION.HOVERED})
    brightness(${VISUAL_EFFECTS.BRIGHTNESS.HOVERED})
    contrast(${VISUAL_EFFECTS.CONTRAST.HOVERED})
    drop-shadow(0 0 20px rgba(255, 255, 255, 0.3))
  `,
  background: (influence: number) => {
    const saturation = Math.max(
      VISUAL_EFFECTS.SATURATION.BACKGROUND_MIN,
      1 - influence * 0.8
    );
    const brightness = Math.max(
      VISUAL_EFFECTS.BRIGHTNESS.BACKGROUND_MIN,
      1 - influence * 0.4
    );
    return `
      saturate(${saturation})
      brightness(${brightness})
      contrast(${VISUAL_EFFECTS.CONTRAST.BACKGROUND})
      blur(${influence * 0.5}px)
    `;
  },
  outsideRange: () =>
    `saturate(${VISUAL_EFFECTS.SATURATION.OUTSIDE_RANGE}) brightness(${VISUAL_EFFECTS.BRIGHTNESS.OUTSIDE_RANGE}) contrast(${VISUAL_EFFECTS.CONTRAST.OUTSIDE_RANGE})`,
  reset: () =>
    `saturate(${VISUAL_EFFECTS.SATURATION.RESET}) brightness(${VISUAL_EFFECTS.BRIGHTNESS.RESET}) contrast(${VISUAL_EFFECTS.CONTRAST.RESET})`,
} as const;

export const applyVisualEffect = (
  element: HTMLElement,
  effect: keyof typeof VISUAL_EFFECT_STYLES,
  influence = 0
) => {
  element.style.filter = VISUAL_EFFECT_STYLES[effect](influence);
};
