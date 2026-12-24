import React from 'react';
import { ALL_SVG_GRADIENTS } from '../data/palette';
import { ColoringPageDef, ColoringShape } from '../types';

export function SvgGradientDefs() {
  return (
    <defs>
      {ALL_SVG_GRADIENTS.map((grad) => (
        <linearGradient
          key={grad.id}
          id={grad.id}
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
          gradientUnits="userSpaceOnUse"
        >
          {(grad.stops || []).map((stop, idx, arr) => (
            <stop
              key={`${grad.id}-${idx}`}
              offset={`${Math.round((idx / Math.max(1, arr.length - 1)) * 100)}%`}
              stopColor={stop}
            />
          ))}
        </linearGradient>
      ))}
    </defs>
  );
}

export function renderSvgShapeElement(
  shape: ColoringShape,
  extraProps: Record<string, unknown>
): React.ReactElement {
  const props = { ...shape.attrs, ...extraProps };
  switch (shape.tag) {
    case 'path':
      return <path key={shape.id} {...props} />;
    case 'circle':
      return <circle key={shape.id} {...props} />;
    case 'ellipse':
      return <ellipse key={shape.id} {...props} />;
    case 'rect':
      return <rect key={shape.id} {...props} />;
    case 'polygon':
      return <polygon key={shape.id} {...props} />;
    case 'text':
      return (
        <text key={shape.id} {...props}>
          {shape.text}
        </text>
      );
  }
}

interface ColoringSvgProps {
  page: ColoringPageDef;
  regionFills?: Record<string, string>;
  className?: string;
  outlineWidth?: number;
  /** 'full' renders fills + outlines, 'fills' renders only fills, 'outlines' renders only crisp black outlines */
  mode?: 'full' | 'fills' | 'outlines';
  onRegionPointerDown?: (regionId: string, e: React.PointerEvent<SVGElement>) => void;
  interactive?: boolean;
  /** Optional prefix for gradient IDs when rendering many thumbnails so IDs don't clash */
  defPrefix?: string;
}

export function ColoringSvg({
  page,
  regionFills = {},
  className = '',
  outlineWidth = 4.5,
  mode = 'full',
  onRegionPointerDown,
  interactive = false,
}: ColoringSvgProps) {
  const fillableShapes = page.shapes.filter((s) => !s.decorative);
  const decorativeShapes = page.shapes.filter((s) => s.decorative);

  return (
    <svg
      viewBox="0 0 600 600"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={page.title}
    >
      {mode !== 'outlines' && <SvgGradientDefs />}

      {(mode === 'full' || mode === 'fills') && (
        <g>
          {fillableShapes.map((shape) => {
            const fillVal = regionFills[shape.id] || '#FFFFFF';
            return renderSvgShapeElement(shape, {
              'data-region-id': shape.id,
              fill: fillVal,
              stroke: fillVal === '#FFFFFF' ? 'none' : fillVal,
              strokeWidth: fillVal === '#FFFFFF' ? 0 : 1.2,
              className: interactive ? 'cursor-pointer transition-opacity duration-100 hover:opacity-95' : undefined,
              onPointerDown: interactive && onRegionPointerDown
                ? (ev: React.PointerEvent<SVGElement>) => onRegionPointerDown(shape.id, ev)
                : undefined,
            });
          })}
        </g>
      )}

      {(mode === 'full' || mode === 'outlines') && (
        <g pointerEvents="none">
          {fillableShapes.map((shape) =>
            renderSvgShapeElement(shape, {
              fill: 'none',
              stroke: '#1E243B',
              strokeWidth: shape.strokeWidth ?? outlineWidth,
              strokeLinecap: 'round',
              strokeLinejoin: 'round',
            })
          )}
          {decorativeShapes.map((shape) =>
            renderSvgShapeElement(shape, {
              fill: shape.fixedFill ?? 'none',
              stroke: shape.strokeWidth === 0 ? 'none' : '#1E243B',
              strokeWidth:
                shape.strokeWidth !== undefined
                  ? shape.strokeWidth
                  : shape.fixedFill
                    ? Math.min(2, outlineWidth * 0.4)
                    : outlineWidth,
              strokeLinecap: 'round',
              strokeLinejoin: 'round',
            })
          )}
        </g>
      )}
    </svg>
  );
}
