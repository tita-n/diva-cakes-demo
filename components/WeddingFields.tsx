"use client";

export type WeddingState = {
  names: string;
  phone: string;
  date: string;
  venue: string;
  guests: string;
  tiers: string;
  budget: string;
  notes: string;
};

export default function WeddingFields({
  form,
  update,
}: {
  form: WeddingState;
  update: (key: keyof WeddingState, value: string) => void;
}) {
  return (
    <div className="form-grid">
      <div className="field full">
        <label htmlFor="w-names">Your names *</label>
        <input
          id="w-names"
          required
          value={form.names}
          onChange={(e) => update("names", e.target.value)}
          placeholder="e.g. Tola & Femi"
        />
      </div>
      <div className="field">
        <label htmlFor="w-phone">
          Phone / WhatsApp <span className="hint">(optional)</span>
        </label>
        <input
          id="w-phone"
          type="tel"
          value={form.phone}
          onChange={(e) => update("phone", e.target.value)}
          placeholder="e.g. 0801 234 5678"
        />
      </div>
      <div className="field">
        <label htmlFor="w-date">Wedding date *</label>
        <input
          id="w-date"
          type="date"
          required
          value={form.date}
          onChange={(e) => update("date", e.target.value)}
        />
      </div>
      <div className="field">
        <label htmlFor="w-venue">
          Venue / area <span className="hint">(optional)</span>
        </label>
        <input
          id="w-venue"
          value={form.venue}
          onChange={(e) => update("venue", e.target.value)}
          placeholder="e.g. Ikoyi, Lagos"
        />
      </div>
      <div className="field">
        <label htmlFor="w-guests">
          Number of guests <span className="hint">(optional)</span>
        </label>
        <input
          id="w-guests"
          type="number"
          min={10}
          value={form.guests}
          onChange={(e) => update("guests", e.target.value)}
          placeholder="e.g. 150"
        />
      </div>
      <div className="field">
        <label htmlFor="w-tiers">Tiers</label>
        <select id="w-tiers" value={form.tiers} onChange={(e) => update("tiers", e.target.value)}>
          <option>Not sure yet</option>
          <option>2 tiers</option>
          <option>3 tiers</option>
          <option>4 tiers</option>
          <option>5 tiers or more</option>
        </select>
      </div>
      <div className="field">
        <label htmlFor="w-budget">
          Budget <span className="hint">(optional)</span>
        </label>
        <input
          id="w-budget"
          value={form.budget}
          onChange={(e) => update("budget", e.target.value)}
          placeholder="e.g. ₦200,000 – ₦400,000"
        />
      </div>
      <div className="field full">
        <label htmlFor="w-notes">
          Tell us about your dream cake <span className="hint">(optional)</span>
        </label>
        <textarea
          id="w-notes"
          value={form.notes}
          onChange={(e) => update("notes", e.target.value)}
          placeholder="Colours, flowers, theme, traditional or white wedding..."
        />
      </div>
    </div>
  );
}
