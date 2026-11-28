import { useEffect, useRef, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { ArrowUpRight, Download, ImagePlus, RotateCcw, Trash2 } from "lucide-react";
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
import {
  defaultInk,
  findProduct,
  findVariant,
  groups,
  inkColours,
  photoNote,
  products,
  spec,
} from "../studio/mockups.js";
import { knockOutWhite, loadBlank, loadImage, renderMockup } from "../studio/render.js";

const MAX_BYTES = 5 * 1024 * 1024;
const ACCEPT = ["image/png", "image/jpeg", "image/webp", "image/svg+xml"];
const SAMPLE_LOGO = "/inklook-logo.png";
const SAMPLE_LOGO_LIGHT = "/inklook-logo-light.png";

function Field({ label, htmlFor, children, hint }) {
  return (
    <div className="field">
      <Label htmlFor={htmlFor} className="field__label">
        {label}
      </Label>
      {children}
      {hint && <p className="field__note">{hint}</p>}
    </div>
  );
}

export default function Studio() {
  usePageMeta(
    "Mock-up Studio",
    "Upload your logo and preview it on real InkLook products: tees, hoodies, polos, tumblers, bottles, totes, notebooks and pens.",
  );
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();
  const product = findProduct(params.get("item"));
  const variant = findVariant(product, params.get("v"));
  const inkId = params.get("ink") || defaultInk(variant);
  const ink = inkColours.find((c) => c.id === inkId) ?? inkColours[0];

  const [text, setText] = useState("");
  const [samples, setSamples] = useState({ dark: null, light: null });
  const [logo, setLogo] = useState(null); // { img, knocked, name, url }
  const [logoMode, setLogoMode] = useState("full");
  const [knockout, setKnockout] = useState(false);
  const [scale, setScale] = useState(1);
  const [offX, setOffX] = useState(0);
  const [offY, setOffY] = useState(0);
  const [error, setError] = useState("");
  const [loaded, setLoaded] = useState({ id: null, assets: null });
  const canvasRef = useRef(null);
  const fileRef = useRef(null);

  const update = (patch) => {
    const next = new URLSearchParams(params);
    Object.entries(patch).forEach(([k, v]) => (v == null ? next.delete(k) : next.set(k, v)));
    setParams(next, { replace: true, preventScrollReset: true });
  };

  useEffect(() => {
    Promise.all([loadImage(SAMPLE_LOGO), loadImage(SAMPLE_LOGO_LIGHT)])
      .then(([dark, light]) => setSamples({ dark, light }))
      .catch(() => {});
  }, []);

  useEffect(() => {
    let live = true;
    loadBlank(variant.id)
      .then((a) => live && setLoaded({ id: variant.id, assets: a }))
      .catch(() => setError("The product photo failed to load. Refresh to try again."));
    return () => {
      live = false;
    };
  }, [variant.id]);

  const assets = loaded.id === variant.id ? loaded.assets : null;
  const sample = variant.surface === "dark" ? samples.light : samples.dark;
  // Narrow products (pens) show sample text instead of the round sample logo.
  const artLogo = logo ? (knockout ? logo.knocked : logo.img) : variant.sampleText ? null : sample;
  const shownText = text || (!logo && variant.sampleText ? variant.sampleText : "");
  const art = {
    logo: artLogo,
    logoMode: logo ? logoMode : "full",
    inkHex: ink.hex,
    text: shownText,
    scale,
    offsetX: offX,
    offsetY: offY,
  };

  useEffect(() => {
    if (!assets || !canvasRef.current) return;
    let cancelled = false;
    document.fonts.load('800 40px "Bricolage Grotesque"').finally(() => {
      if (!cancelled) renderMockup(canvasRef.current, assets, spec(variant.id), art);
    });
    return () => {
      cancelled = true;
    };
    // art is rebuilt every render; list its parts instead
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [assets, variant.id, artLogo, logoMode, ink.hex, shownText, scale, offX, offY, logo]);

  const onFile = async (file) => {
    setError("");
    if (!file) return;
    if (!ACCEPT.includes(file.type)) {
      setError("That file type isn't supported. Use a PNG, JPG, WebP or SVG.");
      return;
    }
    if (file.size > MAX_BYTES) {
      setError("That file is over 5 MB. Try a smaller export of your logo.");
      return;
    }
    const url = URL.createObjectURL(file);
    try {
      const img = await loadImage(url);
      setLogo({ img, knocked: knockOutWhite(img), name: file.name, url });
      setKnockout(file.type === "image/jpeg");
      setLogoMode("full");
    } catch {
      setError("We couldn't read that image. Try exporting it again as PNG.");
    }
  };

  const clearLogo = () => {
    setLogo(null);
    if (fileRef.current) fileRef.current.value = "";
  };

  const resetPlacement = () => {
    setScale(1);
    setOffX(0);
    setOffY(0);
  };

  const proof = (type = "image/png", quality) => {
    const out = document.createElement("canvas");
    renderMockup(out, assets, spec(variant.id), art);
    return out.toDataURL(type, quality);
  };

  const download = () => {
    const a = document.createElement("a");
    a.href = proof();
    a.download = `inklook-proof-${variant.id}.png`;
    a.click();
    toast.success("Proof downloaded", { description: `${product.label}, ${variant.label}` });
  };

  const send = () => {
    const parts = [
      `Mock-up Studio proof: ${product.label} (${variant.label})`,
      logo ? `logo file "${logo.name}" (${logoMode === "ink" ? `one colour, ${ink.label.toLowerCase()}` : "full colour"})` : null,
      text ? `text "${text}" in ${ink.label.toLowerCase()}` : null,
    ].filter(Boolean);
    navigate("/contact", {
      state: { prefill: { need: product.need, details: `${parts.join(", ")}.`, proof: proof("image/jpeg", 0.72) } },
    });
  };

  const pickProduct = (id) => {
    if (!id) return;
    const p = findProduct(id);
    update({ item: id, v: null, ink: p.variants[0].ink ?? null });
    resetPlacement();
  };

  const activeGroup = product.group;
  const s = spec(variant.id);

  return (
    <>
      <PageHead
        sheet="Mock-up Studio"
        title="See it"
        accent="on the real thing."
        lede="Upload your logo and try it on products we've actually made. Every blank here is one of our own production photos."
      />

      <section className="section studio">
        <div className="wrap studio__grid">
          <div
            className="studio__stage"
            style={s ? { aspectRatio: `${s.w} / ${s.h}`, width: `min(100%, calc((100vh - 150px) * ${(s.w / s.h).toFixed(3)}))` } : undefined}
          >
            <canvas
              ref={canvasRef}
              className={`studio__canvas ${assets ? "" : "is-loading"}`}
              width={s?.w}
              height={s?.h}
              role="img"
              aria-label={`${product.label}, ${variant.label}, printed with ${logo ? "your logo" : "a sample logo"}${text ? ` and the text ${text}` : ""}`}
            />
            {!assets && (
              <p className="studio__loading" role="status">
                Loading the blank…
              </p>
            )}
            <div className="studio__tags">
              <Badge variant="solid">{product.label}</Badge>
              <Badge>{variant.label}</Badge>
              {!logo && <Badge variant="brand">{variant.sampleText ? "Sample text" : "Sample logo"}</Badge>}
            </div>
          </div>

          <div className="studio__panel">
            <Tabs value={activeGroup} onValueChange={(g) => pickProduct(products.find((p) => p.group === g)?.id)}>
              <span className="field__label">01 · Pick a product</span>
              <TabsList aria-label="Product groups">
                {groups.map((g) => (
                  <TabsTrigger key={g} value={g}>
                    {g}
                  </TabsTrigger>
                ))}
              </TabsList>
              {groups.map((g) => (
                <TabsContent key={g} value={g}>
                  <ToggleGroup
                    type="single"
                    value={product.id}
                    onValueChange={pickProduct}
                    className="studio__products"
                    aria-label={`${g} products`}
                  >
                    {products
                      .filter((p) => p.group === g)
                      .map((p) => (
                        <ToggleGroupItem key={p.id} value={p.id} className="studio__product">
                          <img src={`/mockups/${p.variants[0].id}.webp`} alt="" loading="lazy" />
                          <span>{p.label}</span>
                        </ToggleGroupItem>
                      ))}
                  </ToggleGroup>
                </TabsContent>
              ))}
            </Tabs>

            {product.variants.length > 1 && (
              <div className="field">
                <span className="field__label" id="variant-label">
                  02 · {product.variantKind === "view" ? "Print side" : "Colour"}:{" "}
                  <span className="field__value">{variant.label}</span>
                </span>
                <ToggleGroup
                  type="single"
                  value={variant.id}
                  onValueChange={(v) => v && update({ v, ink: null })}
                  aria-labelledby="variant-label"
                >
                  {product.variants.map((v) =>
                    v.swatch ? (
                      <Tooltip key={v.id}>
                        <TooltipTrigger asChild>
                          <ToggleGroupItem value={v.id} aria-label={v.label} className="swatchdot">
                            <span style={{ background: v.swatch }} />
                          </ToggleGroupItem>
                        </TooltipTrigger>
                        <TooltipContent>{v.label}</TooltipContent>
                      </Tooltip>
                    ) : (
                      <ToggleGroupItem key={v.id} value={v.id}>
                        {v.label}
                      </ToggleGroupItem>
                    ),
                  )}
                </ToggleGroup>
              </div>
            )}

            <div className="field">
              <span className="field__label" id="logo-label">
                {product.variants.length > 1 ? "03" : "02"} · Your logo
              </span>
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
                    aria-labelledby="logo-label"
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
                <div className="studio__logoopts">
                  <ToggleGroup type="single" value={logoMode} onValueChange={(v) => v && setLogoMode(v)} aria-label="Print style">
                    <ToggleGroupItem value="full">Full colour</ToggleGroupItem>
                    <ToggleGroupItem value="ink">One ink colour</ToggleGroupItem>
                  </ToggleGroup>
                  <div className="studio__switch">
                    <Switch id="knockout" checked={knockout} onCheckedChange={setKnockout} />
                    <Label htmlFor="knockout">Remove white background</Label>
                  </div>
                </div>
              )}
            </div>

            <Field label="Text (optional)" htmlFor="brand-text">
              <input
                id="brand-text"
                className="input"
                maxLength={24}
                placeholder="Add a line, e.g. your event name"
                value={text}
                onChange={(e) => setText(e.target.value)}
              />
            </Field>

            <div className="field">
              <span className="field__label" id="ink-label">
                Ink {logo && logoMode === "full" ? "(text only)" : ""}:{" "}
                <span className="field__value">{ink.label}</span>
              </span>
              <ToggleGroup
                type="single"
                value={ink.id}
                onValueChange={(v) => v && update({ ink: v })}
                aria-labelledby="ink-label"
              >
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
              </ToggleGroup>
            </div>

            <div className="studio__sliders">
              <div className="field">
                <Label className="field__label" id="size-label">
                  Size <span className="field__value">{Math.round(scale * 100)}%</span>
                </Label>
                <Slider aria-labelledby="size-label" min={0.4} max={1.3} step={0.05} value={[scale]} onValueChange={([v]) => setScale(v)} />
              </div>
              <div className="field">
                <Label className="field__label" id="x-label">
                  Left / right
                </Label>
                <Slider aria-labelledby="x-label" min={-0.3} max={0.3} step={0.01} value={[offX]} onValueChange={([v]) => setOffX(v)} />
              </div>
              <div className="field">
                <Label className="field__label" id="y-label">
                  Up / down
                </Label>
                <Slider aria-labelledby="y-label" min={-0.3} max={0.3} step={0.01} value={[offY]} onValueChange={([v]) => setOffY(v)} />
              </div>
              <Button variant="ghost" size="sm" onClick={resetPlacement} className="studio__reset">
                <RotateCcw /> Reset placement
              </Button>
            </div>

            <div className="studio__actions">
              <Button onClick={send} disabled={!assets}>
                Send this proof to a quote <ArrowUpRight />
              </Button>
              <Button variant="outline" onClick={download} disabled={!assets}>
                <Download /> Download proof
              </Button>
            </div>

            <p className="field__note">
              A proof shows placement and colour, not the final print. Our designers check artwork,
              sizes and print method before anything is produced.
            </p>
          </div>
        </div>

        <p className="wrap studio__credits mono">{photoNote}</p>
      </section>
    </>
  );
}
