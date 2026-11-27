import { useEffect, useRef, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { ArrowUpRight, Download, ImagePlus, Trash2 } from "lucide-react";
import PageHead from "../components/PageHead.jsx";
import usePageMeta from "../hooks/usePageMeta.js";
import { blankColours, findMockup, inkColours, mockups } from "../studio/mockups.js";
import { knockOutWhite, loadImage, loadMockup, renderMockup } from "../studio/render.js";

const MAX_BYTES = 5 * 1024 * 1024;
const ACCEPT = ["image/png", "image/jpeg", "image/webp", "image/svg+xml"];

function pick(list, id, fallback = 0) {
  return list.find((x) => x.id === id) ?? list[fallback];
}

function Dots({ name, legend, list, value, onChange }) {
  return (
    <fieldset className="field">
      <legend className="field__label">
        {legend}: <span className="field__value">{value.label}</span>
      </legend>
      <div className="dots">
        {list.map((c) => (
          <label key={c.id} className={`dot ${value.id === c.id ? "is-on" : ""}`} title={c.label}>
            <input
              type="radio"
              name={name}
              value={c.id}
              checked={value.id === c.id}
              onChange={() => onChange(c.id)}
              className="sr-only"
            />
            <span className="dot__fill" style={{ background: c.hex }} aria-hidden="true" />
            <span className="sr-only">{c.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export default function Studio() {
  usePageMeta(
    "Mock-up Studio",
    "Upload your logo and preview it on real T-shirts, sweatshirts, totes, caps and mugs. Download the proof or send it straight to a quote.",
  );
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();
  const product = findMockup(params.get("item"));
  const blank = pick(blankColours, params.get("blank"));
  const ink = pick(inkColours, params.get("ink"), blank.id === "black" ? 1 : 0);

  const [text, setText] = useState("");
  const [logo, setLogo] = useState(null); // { img, name, raw }
  const [logoMode, setLogoMode] = useState("full");
  const [knockout, setKnockout] = useState(false);
  const [scale, setScale] = useState(1);
  const [offsetY, setOffsetY] = useState(0);
  const [error, setError] = useState("");
  const [loaded, setLoaded] = useState({ id: null, assets: null });
  const canvasRef = useRef(null);
  const fileRef = useRef(null);

  const setParam = (key, value) => {
    const next = new URLSearchParams(params);
    next.set(key, value);
    setParams(next, { replace: true, preventScrollReset: true });
  };

  useEffect(() => {
    let live = true;
    loadMockup(product.id).then((a) => live && setLoaded({ id: product.id, assets: a })).catch(() => setError("The product photo failed to load. Refresh to try again."));
    return () => {
      live = false;
    };
  }, [product.id]);

  const assets = loaded.id === product.id ? loaded.assets : null;
  const logoSource = logo ? (knockout ? logo.knocked : logo.img) : null;

  useEffect(() => {
    if (!assets || !canvasRef.current) return;
    let cancelled = false;
    // make sure the display font is ready before drawing text on canvas
    document.fonts.load('800 40px "Bricolage Grotesque"').finally(() => {
      if (cancelled) return;
      renderMockup(canvasRef.current, assets, {
        print: product.print,
        blankHex: blank.hex,
        inkHex: ink.hex,
        logo: logoSource,
        logoMode,
        text: text || (logo ? "" : "Your brand"),
        scale,
        offsetY,
      });
    });
    return () => {
      cancelled = true;
    };
  }, [assets, product, blank, ink, logoSource, logoMode, text, scale, offsetY, logo]);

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
      const knocked = knockOutWhite(img);
      setLogo({ img, knocked, name: file.name });
      setKnockout(file.type === "image/jpeg");
    } catch {
      setError("We couldn't read that image. Try exporting it again as PNG.");
    }
  };

  const clearLogo = () => {
    setLogo(null);
    if (fileRef.current) fileRef.current.value = "";
  };

  const proof = (type = "image/png", quality) => {
    const out = document.createElement("canvas");
    renderMockup(out, assets, {
      print: product.print,
      blankHex: blank.hex,
      inkHex: ink.hex,
      logo: logoSource,
      logoMode,
      text: text || (logo ? "" : "Your brand"),
      scale,
      offsetY,
      backdrop: "#F3EEE3",
    });
    return out.toDataURL(type, quality);
  };

  const download = () => {
    const a = document.createElement("a");
    a.href = proof();
    a.download = `inklook-proof-${product.id}-${blank.id}.png`;
    a.click();
  };

  const send = () => {
    const parts = [
      `Mock-up Studio proof: ${product.label}, ${blank.label} blank, ${ink.label.toLowerCase()}`,
      logo ? `logo file "${logo.name}" (${logoMode === "ink" ? "one-colour" : "full colour"})` : null,
      text ? `text "${text}"` : null,
    ].filter(Boolean);
    navigate("/contact", {
      state: {
        prefill: {
          need: product.need,
          details: `${parts.join(", ")}.`,
          proof: proof("image/jpeg", 0.72),
        },
      },
    });
  };

  return (
    <>
      <PageHead
        sheet="Sheet 04 · Mock-up Studio"
        title="See it"
        accent="before we print it."
        lede="Upload your logo, pick a blank and an ink, and preview it on real product photos. Download the proof, or send it to us with your brief."
      />

      <section className="section studio">
        <div className="wrap studio__grid">
          <div className="studio__stage">
            <div className="studio__halftone" aria-hidden="true" style={{ "--stage": blank.hex }} />
            <canvas
              ref={canvasRef}
              className={`studio__canvas ${assets ? "" : "is-loading"}`}
              width="1000"
              height="1000"
              role="img"
              aria-label={`${product.label} in ${blank.label} printed with ${logo ? "your logo" : "your brand"} in ${ink.label.toLowerCase()}`}
            />
            {!assets && (
              <p className="studio__loading" role="status">
                Loading the blank…
              </p>
            )}
            <dl className="spec" aria-label="Proof specification">
              <div>
                <dt>Item</dt>
                <dd>{product.label}</dd>
              </div>
              <div>
                <dt>Blank</dt>
                <dd>{blank.label}</dd>
              </div>
              <div>
                <dt>Ink</dt>
                <dd>{logo && logoMode === "full" ? "Full colour" : ink.label}</dd>
              </div>
            </dl>
            <span className="config__proof" aria-hidden="true">
              PROOF
            </span>
          </div>

          <div className="studio__panel">
            <fieldset className="field">
              <legend className="field__label">01 · Pick a blank</legend>
              <div className="chips">
                {mockups.map((m) => (
                  <label key={m.id} className={`chip ${product.id === m.id ? "is-on" : ""}`}>
                    <input
                      type="radio"
                      name="product"
                      value={m.id}
                      checked={product.id === m.id}
                      onChange={() => setParam("item", m.id)}
                      className="sr-only"
                    />
                    {m.label}
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="field">
              <span className="field__label" id="logo-label">
                02 · Your logo
              </span>
              {logo ? (
                <div className="upload upload--done">
                  <img src={logo.img.src} alt="" className="upload__thumb" />
                  <span className="upload__name">{logo.name}</span>
                  <button type="button" className="iconbtn" onClick={clearLogo} aria-label="Remove logo">
                    <Trash2 size={18} />
                  </button>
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
                  <ImagePlus size={28} aria-hidden="true" />
                  <span>
                    <strong>Upload a logo</strong> or drop it here
                    <small>PNG with transparency works best. JPG, WebP, SVG up to 5 MB.</small>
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
                Your logo is processed in your browser. It isn&rsquo;t uploaded anywhere.
              </p>

              {logo && (
                <div className="studio__logoopts">
                  <div className="seg" role="radiogroup" aria-label="Print style">
                    {[
                      ["full", "Full colour"],
                      ["ink", "One ink colour"],
                    ].map(([v, l]) => (
                      <label key={v} className={`seg__opt ${logoMode === v ? "is-on" : ""}`}>
                        <input
                          type="radio"
                          name="logoMode"
                          value={v}
                          checked={logoMode === v}
                          onChange={() => setLogoMode(v)}
                          className="sr-only"
                        />
                        {l}
                      </label>
                    ))}
                  </div>
                  <label className="toggle toggle--light">
                    <input type="checkbox" checked={knockout} onChange={(e) => setKnockout(e.target.checked)} />
                    <span className="toggle__track" aria-hidden="true">
                      <span className="toggle__knob" />
                    </span>
                    Remove white background
                  </label>
                </div>
              )}
            </div>

            <div className="field">
              <label htmlFor="brand-text" className="field__label">
                03 · Text {logo ? "(optional)" : ""}
              </label>
              <input
                id="brand-text"
                className="input input--big"
                maxLength={22}
                placeholder={logo ? "Add a line under the logo" : "YOUR BRAND"}
                value={text}
                onChange={(e) => setText(e.target.value)}
              />
            </div>

            <div className="studio__pair">
              <Dots name="blank" legend="04 · Blank" list={blankColours} value={blank} onChange={(id) => setParam("blank", id)} />
              <Dots name="ink" legend="05 · Ink" list={inkColours} value={ink} onChange={(id) => setParam("ink", id)} />
            </div>

            <div className="studio__pair">
              <div className="field">
                <label htmlFor="scale" className="field__label">
                  Print size: <span className="field__value">{Math.round(scale * 100)}%</span>
                </label>
                <input id="scale" type="range" min="0.5" max="1.2" step="0.05" value={scale} onChange={(e) => setScale(Number(e.target.value))} className="range" />
              </div>
              <div className="field">
                <label htmlFor="offset" className="field__label">
                  Position: <span className="field__value">{offsetY === 0 ? "Top" : `${Math.round(offsetY * 100)}% down`}</span>
                </label>
                <input id="offset" type="range" min="0" max="0.4" step="0.02" value={offsetY} onChange={(e) => setOffsetY(Number(e.target.value))} className="range" />
              </div>
            </div>

            <div className="studio__actions">
              <button type="button" className="btn btn--ink" onClick={send} disabled={!assets}>
                Send this proof to a quote <ArrowUpRight size={18} aria-hidden="true" />
              </button>
              <button type="button" className="btn btn--paper" onClick={download} disabled={!assets}>
                <Download size={18} aria-hidden="true" /> Download proof
              </button>
            </div>

            <p className="field__note">
              A proof shows placement and colour, not the final print. Our designers
              check artwork, sizes and print method before anything is produced.
            </p>
          </div>
        </div>

        <p className="wrap studio__credits mono">
          Blank product photos via Pixabay:{" "}
          {mockups.map((m, i) => (
            <span key={m.id}>
              <a href={m.credit.url} target="_blank" rel="noreferrer">
                {m.label} by {m.credit.by}
              </a>
              {i < mockups.length - 1 ? ", " : "."}
            </span>
          ))}
        </p>
      </section>
    </>
  );
}
