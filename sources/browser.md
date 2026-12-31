# The last part of the journey

Survey on 30 December 2026. The available Mac reports arm64, macOS 26.7.1 and Safari 27.2. These are version readings. Display headroom, throughput and sustained behavior on this machine remain unmeasured.

## The calculation and the display

Keep incident light, transported light and emission in linear spectral bands, including values above display white. Compare a small fixed set of bands with fine wavelength integration around absorption edges and emission peaks. Convert to XYZ using the [CIE 1931 2° observer](https://www.cie.co.at/datatable/cie-1931-colour-matching-functions-2-degree-observer) before the output transform. Declare the illuminant and reference white. Clipping to a display gamut before light reaches the next piece of paint could change which pigment fluoresces.

[Safari 26 shipped WebGPU](https://webkit.org/blog/17333/webkit-features-in-safari-26-0/#webgpu), including compute shaders. [Safari 27 added linear color spaces](https://webkit.org/blog/18325/webkit-features-for-safari-27-0/) in several graphics APIs. Check each actual context. Wide gamut concerns which colors can be shown. HDR concerns the range of brightness. A display can give us one without the other.

| Proposed presentation | What to check |
| --- | --- |
| SDR, sRGB | Check whether fixed exposure and smooth highlight compression keep the palest sand and the moving line distinct. Compress outlying colors into gamut. Preserve the small differences beside black. |
| SDR, Display P3 | Request `display-p3` and verify the configuration. Compare the boundary between vermilion and orange with the same spectral frame on sRGB. |
| HDR candidate | Request `rgba16float` with `toneMapping.mode` set to `extended` on a WebGPU canvas. Check the returned configuration, `dynamic-range` and `color-gamut` independently. Match the output encoding to the selected color space exactly once. |

[WebGPU §21](https://www.w3.org/TR/webgpu/#canvas-configuration) and [the canvas configuration options](https://developer.mozilla.org/en-US/docs/Web/API/GPUCanvasContext/configure) describe the request. [WebKit bug 272702, comments 4–6](https://bugs.webkit.org/show_bug.cgi?id=272702) records a historical discrepancy between reported support and displayed output. On supported hardware, put steps above reference white beside an SDR white and a separate P3-only patch. Compare on the panel, ideally with a meter, and repeat when moving the window between displays. Readback only checks the buffer. A screenshot may have undergone its own conversion. Fall back to the SDR treatment when headroom is uncertain. Preserve a still from the same calculation for a browser without a viable moving path.

## What the browser may change

- [Frame callbacks](https://developer.mozilla.org/en-US/docs/Web/API/Window/requestAnimationFrame) vary with refresh rate and [visibility](https://developer.mozilla.org/en-US/docs/Web/API/Page_Visibility_API). Advance an integer count of fluid ticks, recording any stability subdivisions. Limit work per callback, slow down under overload and drop excess wall time. Every process including afterglow advances through the same physical duration. Keep callback timestamps, tick counts and exposure schedules [in the laboratory](../preproduction/ocean-science/PLAN.md#what-to-keep-across-experiments). Freeze on hide and start a new wall-time baseline on return.
- Fit the same complete image at a new size. Keep the seat, field of view, physical grid, preparation and stores fixed. Rebuild size-dependent samples. Test a portrait round trip and a change of pixel density against a held tick. On device loss, recover a consistent checkpoint or show the still.
- Honor [reduced motion](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/%40media/prefers-reduced-motion) on entry and when it changes. Start with a still before any motion and offer a small, keyboard-operable start/stop control in that case.
- [WGSL §15.7](https://www.w3.org/TR/WGSL/#floating-point-evaluation) permits operation-dependent rounding and some flushing of subnormal values. Check shader arithmetic, texture storage, filtering and final conversion independently. Compare a long run’s residuals, phase and faintest visible contrasts to saved reference intervals. Record browser, adapter limits, formats, dimensions, missed presentations and simulated seconds per real minute. A matching opening frame tells us little about the fifth hour.
