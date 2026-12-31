import { blanks, measure, section } from "../../machine-shop/work/gauges.mjs";
import { limits, rise as centeredRise, stock } from "../../machine-shop/work/trial.mjs";
import { ticket } from "./stock.mjs";
import { readTicket } from "../../machine-shop/reader.mjs";
import { read } from "./brocot.mjs";

const toleranceMm = 1e-10;

function finitePositive(name, value) {
  if (!Number.isFinite(value) || value <= 0) {
    throw new RangeError(`${name} must be finite and positive`);
  }
}

function localSection(length, bevel) {
  return section(length, { ...stock, bevel }, 0, 0);
}

function transformed(points, centerX, centerZ, degrees) {
  const angle = degrees * Math.PI / 180;
  const sin = Math.sin(angle), cos = Math.cos(angle);
  return points.map(([x, z]) => [centerX + x * cos + z * sin, centerZ - x * sin + z * cos]);
}

function cutReading(length, width, bevel) {
  const candidate = { ...stock, lipLength: length, lipWidth: width, firstWidth: width, bevel };
  const minimumRadiusMm = stock.thickness * limits.radiusPerThickness;
  const thresholdRadiusMm = Math.max(minimumRadiusMm, bevel);
  const radiusToleranceMm = 1e-12;
  try {
    const cut = blanks(candidate, limits).lip;
    return {
      accepted: cut.reason === "pass",
      reason: cut.reason,
      radiusMm: cut.radius,
      minimumRadiusMm,
      minimumWidthMm: Math.sqrt(2 * length * thresholdRadiusMm),
      minimumWidthInclusive: minimumRadiusMm > bevel,
      borderline: Math.abs(cut.radius - thresholdRadiusMm) <= radiusToleranceMm,
      reviewRequired: Math.abs(cut.radius - thresholdRadiusMm) <= radiusToleranceMm,
      radiusToleranceMm,
    };
  } catch (error) {
    return {
      accepted: false,
      reason: error.message,
      radiusMm: null,
      minimumRadiusMm,
      minimumWidthMm: Math.sqrt(2 * length * thresholdRadiusMm),
      minimumWidthInclusive: minimumRadiusMm > bevel,
      borderline: false,
      reviewRequired: false,
      radiusToleranceMm,
    };
  }
}

// Check the written fractions before accepting the shop's numerical
// reading. On this batch the radius limit and thickness are whole mm.
// A disagreement cannot promote a rejected cut, even at equality.
function checkOrder(cut, order) {
  const l = read(order.length), w = read(order.width), b = read(order.bevel);
  const numerator = w.p * w.p * l.q;
  const denominator = 2n * l.p * w.q * w.q;
  const allowed = w.p * l.q <= l.p * w.q &&
    2n * b.p < BigInt(stock.thickness) * b.q &&
    numerator >= BigInt(cut.minimumRadiusMm) * denominator &&
    numerator * b.q > b.p * denominator;
  if (allowed === cut.accepted) return { ...cut, reviewRequired: false };
  return {
    ...cut,
    shopReading: cut.reason,
    orderPasses: allowed,
    accepted: false,
    reason: "Stock dimensions and shop reading disagree",
    reviewRequired: true,
  };
}

function footprint(length, width, centerX) {
  const a = length / 2, h = stock.thickness / 2;
  const bedBevel = stock.bevel;
  const halfX = stock.bedLength / 2 - stock.corner - bedBevel;
  const halfY = stock.bedWidth / 2 - stock.corner - bedBevel;
  const reachX = Math.abs(centerX) + a + h;
  const reachY = width / 2;
  return {
    supported: reachX <= halfX && reachY <= halfY,
    conservative: true,
    reachXmm: reachX,
    reachYmm: reachY,
    limitXmm: halfX,
    limitYmm: halfY,
    marginXmm: halfX - reachX,
    marginYmm: halfY - reachY,
  };
}

/** A shop-backed hinged placement. All dimensions and returned points are mm. */
export function shelf({ degrees, width = 24, length = 120, bevel = 0.15, reserve = 0.05 }, order) {
  finitePositive("lip width", width);
  finitePositive("lip length", length);
  finitePositive("lip bevel", bevel);
  if (!Number.isFinite(degrees)) throw new RangeError("degrees must be finite");
  if (!Number.isFinite(reserve) || reserve < 0) {
    throw new RangeError("reserve must be finite and nonnegative");
  }

  const request = {
    stock: "PURE",
    bed: {
      shape: "RECT",
      lengthMm: stock.bedLength,
      widthMm: stock.bedWidth,
      cornerMm: stock.corner,
      thicknessMm: stock.thickness,
      bevelMm: stock.bevel,
    },
    lip: {
      shape: "ELLIPSE",
      lengthMm: length,
      widthMm: width,
      thicknessMm: stock.thickness,
      bevelMm: bevel,
    },
    limits: { bendRadiusMm: stock.thickness * limits.radiusPerThickness, gapMm: limits.clearance },
    requestedReserveMm: reserve,
    degrees,
  };

  // A numerical gauge can still be exercised on its own. A Set 1 order
  // always goes out as text before we attempt the placement.
  let delivery;
  if (order) {
    const paper = ticket({ job: { order }, shop: { request } });
    try {
      delivery = readTicket(paper);
      const lip = delivery.parts.LIP;
      length = lip.x;
      width = lip.y;
      bevel = lip.w;
    } catch (error) {
      if (!error.code) throw error;
      delivery = { status: error.code, line: error.line, reason: error.message };
    }
  }
  const measured = cutReading(length, width, bevel);
  const cut = order ? checkOrder(measured, order) : measured;
  if (delivery && !delivery.parts && (cut.accepted || delivery.status === "cut-review")) {
    cut.accepted = false;
    cut.reviewRequired = true;
    cut.reason = delivery.reason;
  }
  const hingeXmm = stock.lipLength / 2 - stock.bevel;
  const knee = delivery?.parts?.LIP.features.knee;
  const localKneeXmm = knee ? knee[0] : length / 2 - bevel;
  const h = knee ? -knee[2] : stock.thickness / 2;
  const bedTop = delivery?.parts?.BED.faces.top.z ?? stock.thickness / 2;
  const targetGapMm = limits.clearance + reserve;
  const hingeZmm = bedTop + targetGapMm;
  const angle = degrees * Math.PI / 180;
  const sin = Math.sin(angle), cos = Math.cos(angle);
  const centerXmm = hingeXmm - localKneeXmm * cos + h * sin;
  const centerZmm = hingeZmm + localKneeXmm * sin + h * cos;
  const placement = {
    centerXmm,
    centerZmm,
    shiftXmm: centerXmm,
    shiftZmm: centerZmm - centeredRise,
  };
  const foot = footprint(length, width, centerXmm);
  const domain = degrees >= 0 && degrees <= 45;
  const supported = domain && foot.supported;
  const lipLocal = localSection(length, bevel);
  const lipWorld = transformed(lipLocal, centerXmm, centerZmm, degrees);
  const bedWorld = section(stock.bedLength, stock, 0, 0);
  const trueGap = supported && cut.accepted ? Math.min(...lipWorld.map(([, z]) => z)) - bedTop : null;
  const marginMm = trueGap === null ? null : trueGap - limits.clearance;
  const status = !cut.accepted && cut.reviewRequired
    ? "cut-review"
    : !cut.accepted
    ? "cut-rejected"
    : !supported
    ? "unsupported"
    : trueGap < -toleranceMm
    ? "overlap"
    : trueGap <= toleranceMm
    ? "touch"
    : trueGap + toleranceMm < limits.clearance
    ? "reserve-short"
    : "pass";

  const naiveResult = domain ? measure(stock, limits, centeredRise, degrees) : null;
  const localKnee = [localKneeXmm, -h];
  const rightWorldKnee = [
    centerXmm + localKneeXmm * cos - h * sin,
    centerZmm - localKneeXmm * sin - h * cos,
  ];
  const leftKnee = [-localKneeXmm, -h];

  return {
    request,
    delivery,
    status,
    cut,
    gauge: {
      supported,
      domain: { minimumDegrees: 0, maximumDegrees: 45, inRange: domain },
      footprint: foot,
      toleranceMm,
    },
    naive: {
      stock: "original machine-shop trial lip",
      riseMm: centeredRise,
      xMm: naiveResult?.x ?? null,
      gapMm: naiveResult?.gap ?? null,
      state: naiveResult?.state ?? "unsupported",
    },
    hinge: {
      fixedXmm: hingeXmm,
      targetHeightAboveBedTopMm: targetGapMm,
      localKneeMm: localKnee,
      otherLocalKneeMm: leftKnee,
      worldMm: cut.accepted ? rightWorldKnee : null,
    },
    placement: cut.accepted ? placement : null,
    gap: {
      minimumMm: trueGap,
      requiredMm: limits.clearance,
      reserveMarginMm: marginMm,
      toleranceMm,
    },
    vertices: cut.accepted ? { lipLocal, lipWorld, bedWorld } : null,
  };
}
