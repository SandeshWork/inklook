import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { ArrowUpRight, Download, ImagePlus, Plus, RotateCcw, Sparkles, Trash2, X } from "lucide-react";
import { toast } from "sonner";
import PageHead from "../components/PageHead.jsx";
import usePageMeta from "../hooks/usePageMeta.js";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import ProductSvg from "../studio/ProductSvg.jsx";
import { findColour, findPreset, findProduct, groups, inkColours, products } from "../studio/products.jsx";
import { isDark } from "../studio/colour.js";
import { loadImage, readFile, renderArt } from "../studio/art.js";

const MAX_BYTES = 5 * 1024 * 1024;
const ACCEPT = ["image/png", "image/jpeg", "image/webp", "image/svg+xml"];
let nextId = 1;

function makePrint(product, view, presetId, extra = {}) {
  const preset = findPreset(product, view, presetId) ?? product.views[view].presets[0];
  return {
    id: `p${nextId++}`,
    view,
    preset: preset.id,
    x: preset.x,
    y: preset.y,
    w: preset.w,
    rot: preset.rot || 0,
    content: product.textFirst ? "text" : "logo",
    text: product.textFirst ? "INKLOOK" : "",
    mode: "full",
    ink: null,
    inkHex: null,
    tagline: "",
    taglineSize: 10,
    ...extra,
  };
}

// "#abc123" or "abc123" -> "#abc123"; anything else -> null
const normHex = (v) => (v && /^#?[0-9a-f]{6}$/i.test(v) ? `#${v.replace("#", "").toLowerCase()}` : null);

function resolveInk(p, fallback) {
  if (p.ink === "custom" && p.inkHex) return { id: "custom", label: `Custom ${p.inkHex.toUpperCase()}`, hex: p.inkHex };
  return inkColours.find((c) => c.id === (p.ink || fallback)) ?? inkColours[0];
}

// A colour-wheel swatch that opens the native colour picker.
function CustomSwatch({ value, active, onChange, label }) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <label className={`swatchdot swatchdot--custom ${active ? "is-on" : ""}`}>
          <span style={active ? { background: value } : undefined} />
          <input type="color" className="sr-only" value={value} onChange={(e) => onChange(e.target.value)} aria-label={label} />
        </label>
      </TooltipTrigger>
      <TooltipContent>{active ? `Custom ${value.toUpperCase()}` : "Pick any colour"}</TooltipContent>
    </Tooltip>
  );
}

function Section({ step, title, children, id }) {
  return (
    <div className="field" role="group" aria-labelledby={id}>
      <span className="field__label" id={id}>
        {step} · {title}
      </span>
      {children}
    </div>
  );
}

export default function Studio() {
  usePageMeta(
    "Mock-up Studio",
    "Upload your logo and place it anywhere on tees, hoodies, sweatshirts, polos, caps, totes, mugs, bottles, tumblers, notebooks and pens.",
  );
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();
  const product = findProduct(params.get("item"));
  const customHex = normHex(params.get("hex"));
  const colour =
    params.get("colour") === "custom" && customHex
      ? { id: "custom", label: `Custom ${customHex.toUpperCase()}`, hex: customHex }
      : findColour(product, params.get("colour"));
  const dark = isDark(colour.hex);
  const viewIds = Object.keys(product.views);

  const [view, setView] = useState(product.start.view);
  const [prints, setPrints] = useState(() => [makePrint(product, product.start.view, product.start.preset)]);
  const [selectedId, setSelectedId] = useState(() => prints[0]?.id);
  const [logo, setLogo] = useState(null); // { img, name, url }
  const [knockout, setKnockout] = useState(false);
  const [samples, setSamples] = useState(null);
  const [fontsReady, setFontsReady] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const svgRef = useRef(null);
  const fileRef = useRef(null);

  useEffect(() => {
    Promise.all([loadImage("/inklook-logo.png"), loadImage("/inklook-logo-light.png")])
      .then(([d, l]) => setSamples({ dark: d, light: l }))
      .catch(() => {});
    document.fonts.load('800 80px "Bricolage Grotesque"').finally(() => setFontsReady(true));
  }, []);

  const selected = prints.find((p) => p.id === selectedId) ?? null;
  const defaultInk = product.id === "pen" ? "gold" : dark ? "white" : "black";
  const inkOf = (p) => resolveInk(p, defaultInk);

  // Artwork image for every print
  const arts = useMemo(() => {
    if (!samples || !fontsReady) return {};
    const out = {};
    for (const p of prints) {
      const ink = resolveInk(p, defaultInk);
      out[p.id] = renderArt({
        tagline: p.tagline,
        taglineSize: p.taglineSize,
        content: p.content,
        logo: logo ? logo.img : dark ? samples.light : samples.dark,
        logoKey: logo ? logo.url.slice(-64) : dark ? "sample-light" : "sample",
        text: p.text,
        mode: logo ? p.mode : "full",
        ink: ink.hex,
        knockout: logo ? knockout : false,
      });
    }
    return out;
  }, [prints, samples, fontsReady, logo, knockout, dark, defaultInk]);

  const setParam = (patch) => {
    const next = new URLSearchParams(params);
    Object.entries(patch).forEach(([k, val]) => (val == null ? next.delete(k) : next.set(k, val)));
    setParams(next, { replace: true, preventScrollReset: true });
  };

  const pickProduct = (id) => {
    if (!id || id === product.id) return;
    const p = findProduct(id);
    setParam({ item: id, colour: null, hex: null });
    const first = makePrint(p, p.start.view, p.start.preset);
    setPrints([first]);
    setSelectedId(first.id);
    setView(p.start.view);
  };

  const updateSelected = (patch) => setPrints((all) => all.map((p) => (p.id === selectedId ? { ...p, ...patch } : p)));

  const applyPreset = (viewId, presetId) => {
    if (!presetId) return;
    const preset = findPreset(product, viewId, presetId);
    if (!preset) return;
    if (!selected) {
      const p = makePrint(product, viewId, presetId);
      setPrints((all) => [...all, p]);
      setSelectedId(p.id);
    } else {
      updateSelected({ view: viewId, preset: preset.id, x: preset.x, y: preset.y, w: preset.w, rot: preset.rot || 0 });
    }
    setView(viewId);
  };

  const addPlacement = () => {
    const used = new Set(prints.filter((p) => p.view === view).map((p) => p.preset));
    const free = product.views[view].presets.find((pr) => !used.has(pr.id)) ?? product.views[view].presets[0];
    const base = selected
      ? {
          content: selected.content,
          text: selected.text,
          mode: selected.mode,
          ink: selected.ink,
          inkHex: selected.inkHex,
          tagline: selected.tagline,
          taglineSize: selected.taglineSize,
        }
      : {};
    const p = makePrint(product, view, free.id, base);
    setPrints((all) => [...all, p]);
    setSelectedId(p.id);
  };

  const removePrint = (id) => {
    setPrints((all) => all.filter((p) => p.id !== id));
    if (id === selectedId) setSelectedId(null);
  };

  // ---------- drag, resize, rotate on the stage ----------
  const toSvg = useCallback((e) => {
    const svg = svgRef.current;
    const pt = svg.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    return pt.matrixTransform(svg.getScreenCTM().inverse());
  }, []);

  const onGrab = (e, p, mode) => {
    e.preventDefault();
    e.stopPropagation();
    setSelectedId(p.id);
    const start = toSvg(e);
    const orig = { ...p };
    const startDist = Math.hypot(start.x - orig.x, start.y - orig.y) || 1;
    const move = (ev) => {
      const now = toSvg(ev);
      let patch;
      if (mode === "move") patch = { x: orig.x + now.x - start.x, y: orig.y + now.y - start.y, preset: null };
      else if (mode === "resize") {
        const d = Math.hypot(now.x - orig.x, now.y - orig.y);
        patch = { w: Math.max(18, Math.min(560, (orig.w * d) / startDist)), preset: null };
      } else {
        const ang = (Math.atan2(now.y - orig.y, now.x - orig.x) * 180) / Math.PI + 90;
        patch = { rot: Math.round(((ang + 540) % 360) - 180), preset: null };
      }
      setPrints((all) => all.map((q) => (q.id === p.id ? { ...q, ...patch } : q)));
    };
    const up = () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
  };

  const onStageKey = (e) => {
    if (!selected) return;
    const step = e.shiftKey ? 16 : 4;
    const delta = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] }[e.key];
    if (delta) {
      e.preventDefault();
      updateSelected({ x: selected.x + delta[0], y: selected.y + delta[1], preset: null });
    }
    if (e.key === "Delete" || e.key === "Backspace") removePrint(selected.id);
  };

  // ---------- logo upload ----------
  const onFile = async (file) => {
    setError("");
    if (!file) return;
    if (!ACCEPT.includes(file.type)) return setError("That file type isn't supported. Use a PNG, JPG, WebP or SVG.");
    if (file.size > MAX_BYTES) return setError("That file is over 5 MB. Try a smaller export of your logo.");
    try {
      const url = await readFile(file);
      const img = await loadImage(url);
      setLogo({ img, url, name: file.name });
      setKnockout(file.type === "image/jpeg");
      if (!product.textFirst) setPrints((all) => all.map((p) => ({ ...p, content: "logo" })));
    } catch {
      setError("We couldn't read that image. Try exporting it again as PNG.");
    }
  };

  const clearLogo = () => {
    setLogo(null);
    if (fileRef.current) fileRef.current.value = "";
  };

  // ---------- proof ----------
  const placementName = (p) => {
    const preset = p.preset && findPreset(product, p.view, p.preset);
    const where = preset ? preset.label : "Custom position";
    return viewIds.length > 1 ? `${product.views[p.view].label} · ${where}` : where;
  };

  const makeProof = async (type, quality) => {
    const withPrints = viewIds.filter((id) => prints.some((p) => p.view === id));
    const { exportProof } = await import("../studio/exportProof.js");
    return exportProof({
      product,
      colour: colour.hex,
      colourLabel: colour.label,
      views: withPrints.length ? withPrints : [view],
      prints,
      arts,
      type,
      quality,
    });
  };

  const download = async () => {
    setBusy(true);
    try {
      const a = document.createElement("a");
      a.href = await makeProof("image/png");
      a.download = `inklook-proof-${product.id}-${colour.id}.png`;
      a.click();
      toast.success("Proof downloaded", { description: `${colour.label} ${product.label}` });
    } catch {
      toast.error("Couldn't build the proof. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  // kind: "quote" sends the proof as-is; "designs" asks the team for more design options.
  const send = async (kind = "quote") => {
    setBusy(true);
    try {
      const proof = await makeProof("image/jpeg", 0.8);
      const lines = prints.map((p) => {
        const what = p.content === "text" ? `text "${p.text || "YOUR BRAND"}"` : logo ? `logo "${logo.name}"` : "logo (to be supplied)";
        const tag = p.tagline?.trim() ? ` with tagline "${p.tagline.trim()}"` : "";
        const style = p.content === "logo" && (!logo || p.mode === "full") ? "full colour" : inkOf(p).label.toLowerCase();
        return `${placementName(p)}: ${what}${tag}, ${style}`;
      });
      const summary = `${colour.label} ${product.label}. ${lines.join("; ")}.`;
      const details =
        kind === "designs"
          ? `I'd like to see more design options. Starting point from the Mock-up Studio: ${summary} Please suggest a few other layouts and colourways.`
          : `Mock-up Studio proof. ${summary}`;
      navigate("/contact", { state: { prefill: { need: product.need, details, proof } } });
    } catch {
      toast.error("Couldn't build the proof. Please try again.");
      setBusy(false);
    }
  };

  const selInk = selected ? inkOf(selected) : null;

  return (
    <>
      <PageHead
        sheet="Mock-up Studio"
        title="Put your logo"
        accent="anywhere."
        lede="Pick a product and a colour, upload your logo, then drag it wherever you want it: left chest, a sleeve, the full back, or a spot of your own."
      />

      <section className="section studio">
        <div className="wrap studio__grid">
          <div className="studio__left">
            {viewIds.length > 1 && (
              <Tabs value={view} onValueChange={setView} className="studio__views">
                <TabsList aria-label="Product side">
                  {viewIds.map((id) => (
                    <TabsTrigger key={id} value={id}>
                      {product.views[id].label}
                      {prints.some((p) => p.view === id) && <span className="studio__dot" aria-hidden="true" />}
                    </TabsTrigger>
                  ))}
                </TabsList>
              </Tabs>
            )}
            <div
              className="studio__stage studio__stage--svg"
              tabIndex={0}
              onKeyDown={onStageKey}
              onPointerDown={() => setSelectedId(null)}
              aria-label="Mock-up preview. Select a placement, then use the arrow keys to move it."
            >
              <ProductSvg
                ref={svgRef}
                product={product}
                view={view}
                colour={colour.hex}
                prints={prints.filter((p) => p.view === view)}
                arts={arts}
                selectedId={selectedId}
                interactive
                onGrab={onGrab}
                className="studio__svg"
                title={`${colour.label} ${product.label}, ${product.views[view].label.toLowerCase()}`}
              />
              <div className="studio__tags">
                <Badge variant="solid">{product.label}</Badge>
                <Badge>{colour.label}</Badge>
                {!logo && <Badge variant="brand">Sample logo</Badge>}
              </div>
            </div>
            <p className="field__note studio__hint">
              Drag a print to move it. Drag the blue square to resize and the circle to rotate. Arrow keys nudge the
              selected print.
            </p>
          </div>

          <div className="studio__panel">
            <Tabs value={product.group} onValueChange={(g) => pickProduct(products.find((p) => p.group === g)?.id)}>
              <span className="field__label">01 · Product</span>
              <TabsList aria-label="Product groups">
                {groups.map((g) => (
                  <TabsTrigger key={g} value={g}>
                    {g}
                  </TabsTrigger>
                ))}
              </TabsList>
              {groups.map((g) => (
                <TabsContent key={g} value={g}>
                  <ToggleGroup type="single" value={product.id} onValueChange={pickProduct} className="studio__products" aria-label={`${g} products`}>
                    {products
                      .filter((p) => p.group === g)
                      .map((p) => (
                        <ToggleGroupItem key={p.id} value={p.id} className="studio__product">
                          <ProductSvg product={p} view={p.start.view} colour={p.colours[0].hex} className="studio__thumb" title="" />
                          <span>{p.label}</span>
                        </ToggleGroupItem>
                      ))}
                  </ToggleGroup>
                </TabsContent>
              ))}
            </Tabs>

            <Section step="02" title={`Colour: ${colour.label}`} id="colour-label">
              <ToggleGroup type="single" value={colour.id} onValueChange={(id) => id && setParam({ colour: id })} aria-labelledby="colour-label">
                {product.colours.map((c) => (
                  <Tooltip key={c.id}>
                    <TooltipTrigger asChild>
                      <ToggleGroupItem value={c.id} aria-label={c.label} className="swatchdot">
                        <span style={{ background: c.hex }} />
                      </ToggleGroupItem>
                    </TooltipTrigger>
                    <TooltipContent>{c.label}</TooltipContent>
                  </Tooltip>
                ))}
                <CustomSwatch
                  value={colour.hex}
                  active={colour.id === "custom"}
                  label={`Custom ${product.label.toLowerCase()} colour`}
                  onChange={(hex) => setParam({ colour: "custom", hex: hex.slice(1) })}
                />
              </ToggleGroup>
              <p className="field__note">Need your brand colour? Use the colour wheel. We'll confirm the closest available match before printing.</p>
            </Section>

            <Section step="03" title="Your logo" id="logo-label">
              {logo ? (
                <div className="upload upload--done">
                  <img src={logo.url} alt="" className="upload__thumb" />
                  <span className="upload__name">{logo.name}</span>
                  <Button variant="ghost" size="icon" onClick={clearLogo} aria-label="Remove logo">
                    <Trash2 />
                  </Button>
                </div>
              ) : (
                <label
                  className="upload"
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => {
                    e.preventDefault();
                    onFile(e.dataTransfer.files?.[0]);
                  }}
                >
                  <ImagePlus size={26} aria-hidden="true" />
                  <span>
                    <strong>Upload your logo</strong> or drop it here
                    <small>PNG with a transparent background works best. JPG, WebP or SVG up to 5 MB.</small>
                  </span>
                  <input
                    ref={fileRef}
                    type="file"
                    accept={ACCEPT.join(",")}
                    className="sr-only"
                    aria-describedby={error ? "logo-error" : "logo-note"}
                    onChange={(e) => onFile(e.target.files?.[0])}
                  />
                </label>
              )}
              {error && (
                <p className="line__error" id="logo-error" role="alert">
                  {error}
                </p>
              )}
              <p className="field__note" id="logo-note">
                Your file stays in your browser. Nothing is uploaded.
              </p>
              {logo && (
                <div className="studio__switch">
                  <Switch id="knockout" checked={knockout} onCheckedChange={setKnockout} />
                  <Label htmlFor="knockout">Remove white background</Label>
                </div>
              )}
            </Section>

            <Section step="04" title="Placements" id="placements-label">
              {prints.length > 0 && (
                <ul className="placements">
                  {prints.map((p) => (
                    <li key={p.id}>
                      <button
                        type="button"
                        className={`placement ${p.id === selectedId ? "is-on" : ""}`}
                        aria-pressed={p.id === selectedId}
                        onClick={() => {
                          setSelectedId(p.id);
                          setView(p.view);
                        }}
                      >
                        {placementName(p)}
                      </button>
                      <Button variant="ghost" size="icon" onClick={() => removePrint(p.id)} aria-label={`Remove ${placementName(p)}`}>
                        <X />
                      </Button>
                    </li>
                  ))}
                </ul>
              )}
              <Button variant="outline" size="sm" onClick={addPlacement} className="self-start">
                <Plus /> Add a print on the {product.views[view].label.toLowerCase()}
              </Button>
            </Section>

            {selected && (
              <>
                <Section step="05" title="Position" id="position-label">
                  {viewIds.map((vid) => (
                    <div key={vid} className="presets">
                      {viewIds.length > 1 && <span className="presets__view">{product.views[vid].label}</span>}
                      <ToggleGroup
                        type="single"
                        value={selected.view === vid ? selected.preset || "" : ""}
                        onValueChange={(id) => applyPreset(vid, id)}
                        aria-label={`${product.views[vid].label} positions`}
                      >
                        {product.views[vid].presets.map((pr) => (
                          <ToggleGroupItem key={pr.id} value={pr.id} className="preset">
                            {pr.label}
                          </ToggleGroupItem>
                        ))}
                      </ToggleGroup>
                    </div>
                  ))}
                  <p className="field__note">Or drag it anywhere on the {product.label.toLowerCase()}.</p>
                </Section>

                <Section step="06" title="This print" id="print-label">
                  <ToggleGroup type="single" value={selected.content} onValueChange={(v) => v && updateSelected({ content: v })} aria-label="Print content">
                    <ToggleGroupItem value="logo">Logo</ToggleGroupItem>
                    <ToggleGroupItem value="text">Text</ToggleGroupItem>
                  </ToggleGroup>
                  {selected.content === "text" && (
                    <input
                      className="input studio__text"
                      maxLength={28}
                      placeholder="YOUR BRAND"
                      aria-label="Print text"
                      value={selected.text}
                      onChange={(e) => updateSelected({ text: e.target.value })}
                    />
                  )}
                  {selected.content === "logo" && logo && (
                    <ToggleGroup type="single" value={selected.mode} onValueChange={(v) => v && updateSelected({ mode: v })} aria-label="Print style">
                      <ToggleGroupItem value="full">Full colour</ToggleGroupItem>
                      <ToggleGroupItem value="ink">One ink colour</ToggleGroupItem>
                    </ToggleGroup>
                  )}
                  <div className="studio__tagline">
                    <Label htmlFor="tagline-input" className="field__value">
                      Tagline <span className="studio__optional">optional</span>
                    </Label>
                    <input
                      id="tagline-input"
                      className="input"
                      maxLength={40}
                      placeholder="e.g. Built for builders"
                      value={selected.tagline}
                      onChange={(e) => updateSelected({ tagline: e.target.value })}
                    />
                    {selected.tagline.trim() && (
                      <div className="field">
                        <Label className="field__label" id="tagline-size-label">
                          Tagline font size <span className="field__value">{selected.taglineSize}</span>
                        </Label>
                        <Slider
                          aria-labelledby="tagline-size-label"
                          min={4}
                          max={30}
                          step={1}
                          value={[selected.taglineSize]}
                          onValueChange={([v]) => updateSelected({ taglineSize: v })}
                        />
                      </div>
                    )}
                  </div>
                  {(selected.content === "text" || (logo && selected.mode === "ink") || selected.tagline.trim()) && (
                    <div className="studio__inks">
                      <span className="field__value" id="ink-label">
                        {selected.content === "text" || (logo && selected.mode === "ink") ? "Ink" : "Tagline ink"}: {selInk.label}
                      </span>
                      <ToggleGroup type="single" value={selInk.id} onValueChange={(v) => v && updateSelected({ ink: v })} aria-labelledby="ink-label">
                        {inkColours.map((c) => (
                          <Tooltip key={c.id}>
                            <TooltipTrigger asChild>
                              <ToggleGroupItem value={c.id} aria-label={c.label} className="swatchdot">
                                <span style={{ background: c.hex }} />
                              </ToggleGroupItem>
                            </TooltipTrigger>
                            <TooltipContent>{c.label}</TooltipContent>
                          </Tooltip>
                        ))}
                        <CustomSwatch
                          value={selInk.hex}
                          active={selInk.id === "custom"}
                          label="Custom ink colour"
                          onChange={(hex) => updateSelected({ ink: "custom", inkHex: hex })}
                        />
                      </ToggleGroup>
                    </div>
                  )}
                  <div className="studio__sliders">
                    <div className="field">
                      <Label className="field__label" id="size-label">
                        Size <span className="field__value">{Math.round(selected.w)}</span>
                      </Label>
                      <Slider aria-labelledby="size-label" min={18} max={520} step={2} value={[selected.w]} onValueChange={([v]) => updateSelected({ w: v, preset: null })} />
                    </div>
                    <div className="field">
                      <Label className="field__label" id="rot-label">
                        Rotation <span className="field__value">{selected.rot}°</span>
                      </Label>
                      <Slider aria-labelledby="rot-label" min={-180} max={180} step={1} value={[selected.rot]} onValueChange={([v]) => updateSelected({ rot: v, preset: null })} />
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="studio__reset"
                      onClick={() => applyPreset(selected.view, selected.preset || product.views[selected.view].presets[0].id)}
                    >
                      <RotateCcw /> Snap to preset
                    </Button>
                  </div>
                </Section>
              </>
            )}

            <div className="studio__actions">
              <Button onClick={() => send("quote")} disabled={busy || !prints.length}>
                Send this proof to a quote <ArrowUpRight />
              </Button>
              <Button variant="outline" onClick={download} disabled={busy}>
                <Download /> Download proof
              </Button>
            </div>
            <p className="field__note">
              The proof includes every side that has a print. It shows placement and colour, not the final print. Our
              designers check artwork, sizes and print method before anything is produced.
            </p>

            <div className="studio__more">
              <span className="studio__more-icon" aria-hidden="true">
                <Sparkles />
              </span>
              <div>
                <strong>Want to see more designs?</strong>
                <p>Tell us about your brand and our designers will send you a few more layouts and colourways to choose from.</p>
              </div>
              <Button variant="outline" onClick={() => send("designs")} disabled={busy}>
                See more designs <ArrowUpRight />
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
