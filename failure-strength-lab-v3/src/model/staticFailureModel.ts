import { COLORS, LabState, Status } from './types';

export function staticStatus(s: LabState): Status {
  const l = s.staticLoad;
  const ductile = s.material === 'ductile';
  const tension = s.staticDemand === 'tension';

  if (ductile) {
    if (l < 45) return { badge: 'Elastic response', color: COLORS.green, title: 'Recoverable elastic strain', copy: `${tension ? 'Tension' : 'Compression'} demand remains within the linear-elastic regime.` };
    if (l < 72) return { badge: 'Approaching Sy', color: COLORS.yellow, title: 'Yield onset approaching', copy: 'Sy marks the onset of permanent plastic deformation for ductile metallic piping.' };
    return { badge: 'Yielding likely', color: COLORS.orange, title: tension ? 'Plastic elongation / necking' : 'Plastic compression / local buckling', copy: tension ? 'Ductile tension exhibits plastic elongation, strain hardening, and necking before rupture.' : 'Ductile compression exhibits shortening, wall wrinkling, and local buckling or collapse.' };
  }

  if (tension) {
    if (l < 45) return { badge: s.flawEnabled ? 'Flaw present · low stress' : 'Elastic response', color: s.flawEnabled ? COLORS.yellow : COLORS.green, title: s.flawEnabled ? 'Flaw present, low nominal stress' : 'Minimal visible strain', copy: s.flawEnabled ? 'A surface defect is present, while nominal tensile stress remains below critical fracture threshold.' : 'Low-ductility response remains nearly linear-elastic until brittle crack propagation.' };
    if (l < 72) return { badge: 'Crack-sensitive', color: COLORS.yellow, title: 'Tensile crack propagation risk', copy: 'Brittle tension can propagate flaws with minimal plastic warning.' };
    return { badge: 'Fracture risk', color: COLORS.red, title: 'Sudden brittle fracture', copy: 'Brittle tension is governed by crack opening and sudden fracture rather than ductile yielding.' };
  }

  if (l < 45) return { badge: 'Elastic response', color: COLORS.green, title: 'Minimal compressive deformation', copy: 'Brittle compression shows low sensitivity to tensile crack opening at low stress.' };
  if (l < 72) return { badge: 'Crushing / splitting', color: COLORS.orange, title: 'Localized compressive damage', copy: 'Brittle compression develops localized crushing and axial splitting rather than necking.' };
  return { badge: 'Fracture risk', color: COLORS.red, title: 'Compression-driven fracture', copy: 'High brittle compression leads to crushing, axial splitting, or diagonal shear fracture.' };
}
