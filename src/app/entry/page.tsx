"use client";

import { useState } from "react";

const BEDROOM_LABELS = ["A", "B", "C", "D", "E", "F"] as const;

export default function EntryModePage() {
  const [bedroomCount, setBedroomCount] = useState(2);
  const [city, setCity] = useState("Centralia");

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-afh-navy">
          Entry Mode Input Form
        </h1>
        <p className="mt-1 text-slate-600">
          Single form → 2D floor plan, AFH specs, permit packet. Design Agent +
          Moltbot use this as the only starting point. Baseline city: Centralia,
          WA.
        </p>
      </div>

      <form className="space-y-8">
        {/* A. Basic info */}
        <section className="card space-y-4">
          <h2 className="text-lg font-semibold text-afh-navy">
            A. Basic Information (Required)
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="text-sm font-medium text-slate-700">
                Property Address
              </span>
              <input
                type="text"
                className="mt-1 w-full rounded border border-slate-300 px-3 py-2"
                placeholder="e.g. 123 Main St"
              />
            </label>
            <label className="block">
              <span className="text-sm font-medium text-slate-700">City</span>
              <select
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="mt-1 w-full rounded border border-slate-300 px-3 py-2"
              >
                <option value="Centralia">Centralia, WA</option>
                <option value="Chehalis">Chehalis, WA</option>
                <option value="Lacey">Lacey, WA</option>
                <option value="Tumwater">Tumwater, WA</option>
                <option value="Olympia">Olympia, WA</option>
              </select>
            </label>
            <label className="block">
              <span className="text-sm font-medium text-slate-700">
                Parcel Number (if available)
              </span>
              <input
                type="text"
                className="mt-1 w-full rounded border border-slate-300 px-3 py-2"
              />
            </label>
            <label className="block">
              <span className="text-sm font-medium text-slate-700">
                Total Approx. Living Area (sq ft)
              </span>
              <input
                type="number"
                className="mt-1 w-full rounded border border-slate-300 px-3 py-2"
                placeholder="e.g. 2400"
              />
            </label>
          </div>
          <div className="flex flex-wrap gap-4">
            <label className="flex items-center gap-2">
              <input type="checkbox" defaultChecked />
              <span className="text-sm">Single Family Residence</span>
            </label>
            <label className="flex items-center gap-2">
              <input type="checkbox" />
              <span className="text-sm">Adult Family Home (AFH) target use</span>
            </label>
          </div>
          <div>
            <span className="text-sm font-medium text-slate-700">
              Total Floors
            </span>
            <div className="mt-1 flex gap-4">
              <label className="flex items-center gap-2">
                <input type="radio" name="floors" value="1" />
                <span className="text-sm">1 story</span>
              </label>
              <label className="flex items-center gap-2">
                <input type="radio" name="floors" value="2" defaultChecked />
                <span className="text-sm">2 story</span>
              </label>
              <label className="flex items-center gap-2">
                <input type="radio" name="floors" value="basement" />
                <span className="text-sm">Basement (finished / unfinished)</span>
              </label>
            </div>
          </div>
        </section>

        {/* B. Bedrooms A–F */}
        <section className="card space-y-4">
          <h2 className="text-lg font-semibold text-afh-navy">
            B. Room & Bedroom Data (DSHS – bedrooms must be labeled A–F)
          </h2>
          <label className="block">
            <span className="text-sm font-medium text-slate-700">
              Total Bedrooms (AFH use)
            </span>
            <select
              value={bedroomCount}
              onChange={(e) => setBedroomCount(Number(e.target.value))}
              className="mt-1 w-full max-w-xs rounded border border-slate-300 px-3 py-2"
            >
              {[2, 3, 4, 5, 6].map((n) => (
                <option key={n} value={n}>
                  {n} bedrooms
                </option>
              ))}
            </select>
          </label>
          <div className="grid gap-4 sm:grid-cols-2">
            {BEDROOM_LABELS.slice(0, bedroomCount).map((label) => (
              <div key={label} className="rounded border border-slate-200 p-4">
                <h3 className="font-medium text-afh-navy">Bedroom {label}</h3>
                <div className="mt-2 space-y-2">
                  <label className="block">
                    <span className="text-xs text-slate-600">Floor</span>
                    <input
                      type="text"
                      className="mt-0.5 w-full rounded border border-slate-300 px-2 py-1 text-sm"
                      placeholder="1 or 2"
                    />
                  </label>
                  <label className="block">
                    <span className="text-xs text-slate-600">
                      Approx. Size (L x W ft)
                    </span>
                    <input
                      type="text"
                      className="mt-0.5 w-full rounded border border-slate-300 px-2 py-1 text-sm"
                      placeholder="e.g. 12 x 10"
                    />
                  </label>
                  <div className="flex gap-4">
                    <label className="flex items-center gap-1">
                      <input type="checkbox" />
                      <span className="text-xs">Window</span>
                    </label>
                    <label className="flex items-center gap-1">
                      <input type="checkbox" />
                      <span className="text-xs">Closet</span>
                    </label>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* C. Bathroom & common areas */}
        <section className="card space-y-4">
          <h2 className="text-lg font-semibold text-afh-navy">
            C. Bathroom & Common Areas
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="text-sm font-medium text-slate-700">
                Bathroom 1 – Floor
              </span>
              <input
                type="text"
                className="mt-1 w-full rounded border border-slate-300 px-3 py-2"
              />
            </label>
            <label className="block">
              <span className="text-sm font-medium text-slate-700">
                Full / Half
              </span>
              <select className="mt-1 w-full rounded border border-slate-300 px-3 py-2">
                <option>Full</option>
                <option>Half</option>
              </select>
            </label>
            <label className="block">
              <span className="text-sm font-medium text-slate-700">
                Shower / Tub
              </span>
              <input
                type="text"
                className="mt-1 w-full rounded border border-slate-300 px-3 py-2"
                placeholder="e.g. Tub with shower"
              />
            </label>
            <label className="flex items-center gap-2 pt-6">
              <input type="checkbox" />
              <span className="text-sm">ADA elements planned?</span>
            </label>
          </div>
          <div>
            <span className="text-sm font-medium text-slate-700">
              Common Areas
            </span>
            <div className="mt-2 flex flex-wrap gap-4">
              {["Living Room", "Dining Area", "Kitchen", "Laundry", "Staff Area / Office"].map(
                (area) => (
                  <label key={area} className="flex items-center gap-2">
                    <input type="checkbox" defaultChecked />
                    <span className="text-sm">{area}</span>
                  </label>
                )
              )}
            </div>
          </div>
        </section>

        {/* D. Exiting & circulation */}
        <section className="card space-y-4">
          <h2 className="text-lg font-semibold text-afh-navy">
            D. Exiting & Circulation (WABO critical)
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="text-sm font-medium text-slate-700">
                Primary Entrance – Location
              </span>
              <input
                type="text"
                className="mt-1 w-full rounded border border-slate-300 px-3 py-2"
                placeholder="e.g. Front, main floor"
              />
            </label>
            <label className="block">
              <span className="text-sm font-medium text-slate-700">
                Primary Entrance – Door Width (inches)
              </span>
              <input
                type="number"
                className="mt-1 w-full rounded border border-slate-300 px-3 py-2"
                placeholder="e.g. 36"
              />
            </label>
            <label className="block">
              <span className="text-sm font-medium text-slate-700">
                Secondary Exit – Location
              </span>
              <input
                type="text"
                className="mt-1 w-full rounded border border-slate-300 px-3 py-2"
              />
            </label>
            <label className="block">
              <span className="text-sm font-medium text-slate-700">
                Secondary Exit – Door Width (inches)
              </span>
              <input
                type="number"
                className="mt-1 w-full rounded border border-slate-300 px-3 py-2"
              />
            </label>
            <label className="block">
              <span className="text-sm font-medium text-slate-700">
                Hallway Minimum Width (inches)
              </span>
              <input
                type="number"
                className="mt-1 w-full rounded border border-slate-300 px-3 py-2"
                placeholder="e.g. 36"
              />
            </label>
          </div>
          <div>
            <span className="text-sm font-medium text-slate-700">Stairs</span>
            <div className="mt-2 flex gap-4">
              <label className="flex items-center gap-2">
                <input type="radio" name="stairs" value="none" />
                <span className="text-sm">None</span>
              </label>
              <label className="flex items-center gap-2">
                <input type="radio" name="stairs" value="yes" defaultChecked />
                <span className="text-sm">Interior Stairs</span>
              </label>
            </div>
            <div className="mt-2 flex gap-4">
              <label className="block">
                <span className="text-xs text-slate-600">Width (inches)</span>
                <input
                  type="number"
                  className="mt-0.5 w-24 rounded border border-slate-300 px-2 py-1"
                />
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" />
                <span className="text-sm">Handrail</span>
              </label>
            </div>
          </div>
          <div>
            <span className="text-sm font-medium text-slate-700">Ramp</span>
            <div className="mt-2 flex gap-4">
              <label className="flex items-center gap-2">
                <input type="radio" name="ramp" value="no" defaultChecked />
                <span className="text-sm">No Ramp</span>
              </label>
              <label className="flex items-center gap-2">
                <input type="radio" name="ramp" value="yes" />
                <span className="text-sm">Ramp Provided</span>
              </label>
            </div>
            <div className="mt-2 flex flex-wrap gap-4">
              <label className="block">
                <span className="text-xs text-slate-600">
                  Height Change (inches)
                </span>
                <input
                  type="number"
                  className="mt-0.5 w-24 rounded border border-slate-300 px-2 py-1"
                />
              </label>
              <label className="block">
                <span className="text-xs text-slate-600">
                  Ramp Length (feet)
                </span>
                <input
                  type="number"
                  className="mt-0.5 w-24 rounded border border-slate-300 px-2 py-1"
                />
              </label>
              <span className="text-xs text-slate-500">
                Slope 1:12 assumed unless specified
              </span>
            </div>
          </div>
        </section>

        {/* E. Fire / safety */}
        <section className="card space-y-4">
          <h2 className="text-lg font-semibold text-afh-navy">
            E. Fire / Safety / Notes
          </h2>
          <div className="flex flex-wrap gap-6">
            <label className="flex items-center gap-2">
              <input type="checkbox" defaultChecked />
              <span className="text-sm">Smoke detectors – Existing</span>
            </label>
            <label className="flex items-center gap-2">
              <input type="checkbox" />
              <span className="text-sm">Smoke detectors – To be added</span>
            </label>
            <label className="flex items-center gap-2">
              <input type="checkbox" />
              <span className="text-sm">Emergency lighting</span>
            </label>
          </div>
          <label className="block">
            <span className="text-sm font-medium text-slate-700">
              Special Notes for Inspector
            </span>
            <textarea
              rows={3}
              className="mt-1 w-full rounded border border-slate-300 px-3 py-2"
              placeholder="Any clarifications or special conditions"
            />
          </label>
        </section>

        <div className="flex gap-4">
          <button type="submit" className="btn-primary">
            Generate Permit Packet (Design Agent + Moltbot)
          </button>
          <button type="button" className="btn-secondary">
            Export Form (PDF)
          </button>
        </div>
      </form>

      <p className="text-sm text-slate-500">
        This form drives automatic generation of: 2D floor plan, AFH scope of
        work, Centralia (or selected city) permit application package, and
        WABO/DSHS checklist alignment. Use with{" "}
        <a href="/moltbot" className="text-afh-accent underline">
          Moltbot commands
        </a>{" "}
        and{" "}
        <a href="/qa-rulebook" className="text-afh-accent underline">
          Drawing QA Rulebook
        </a>
        .
      </p>
      </div>
    </div>
  );
}
