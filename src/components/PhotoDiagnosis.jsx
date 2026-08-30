import { useEffect, useRef, useState } from 'react';
import { ImageUp, X, Check, Lock, ArrowRight, Loader2 } from 'lucide-react';
import { useCursorGlow } from '../hooks/useReveal.js';

const MAX_MB = 12;

export default function PhotoDiagnosis() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [dragging, setDragging] = useState(false);
  const [status, setStatus] = useState('idle'); // idle | sending | sent
  const [error, setError] = useState('');
  const [fields, setFields] = useState({ description: '', name: '', phone: '' });

  const inputRef = useRef(null);
  const panelRef = useCursorGlow();
  const dragDepth = useRef(0);

  useEffect(() => () => preview && URL.revokeObjectURL(preview), [preview]);

  const acceptFile = (f) => {
    if (!f) return;
    if (!f.type.startsWith('image/')) {
      setError('That file is not an image. JPG, PNG, or HEIC works.');
      return;
    }
    if (f.size > MAX_MB * 1024 * 1024) {
      setError(`That image is over ${MAX_MB} MB. Try a smaller one.`);
      return;
    }
    setError('');
    if (preview) URL.revokeObjectURL(preview);
    setFile(f);
    setPreview(URL.createObjectURL(f));
  };

  const clearFile = () => {
    if (preview) URL.revokeObjectURL(preview);
    setFile(null);
    setPreview(null);
    if (inputRef.current) inputRef.current.value = '';
  };

  const onDrop = (e) => {
    e.preventDefault();
    dragDepth.current = 0;
    setDragging(false);
    acceptFile(e.dataTransfer.files?.[0]);
  };

  const onSubmit = (e) => {
    e.preventDefault();
    if (!fields.name.trim() || !fields.phone.trim()) {
      setError('Add a name and a number so we know who to call back.');
      return;
    }
    setError('');
    setStatus('sending');
    // Demo build: no backend. The delay stands in for the network round-trip.
    window.setTimeout(() => setStatus('sent'), 1150);
  };

  const reset = () => {
    clearFile();
    setFields({ description: '', name: '', phone: '' });
    setStatus('idle');
    setError('');
  };

  const set = (key) => (e) => setFields((f) => ({ ...f, [key]: e.target.value }));

  return (
    <div className="pdx" ref={panelRef} data-reveal="settle" style={{ '--d': '220ms' }}>
      <div className="pdx__glow" aria-hidden="true" />
      <div className="pdx__cursor" aria-hidden="true" />

      <div className="pdx__head">
        <div className="pdx__head-left">
          <span className="lume lume--dark" style={{ '--lume-w': '28px' }} />
          <h2 className="pdx__title t-label">Photo Diagnosis</h2>
        </div>
        <span className="pdx__flag t-label">No Cost</span>
      </div>

      {status === 'sent' ? (
        <div className="pdx__done" role="status">
          <span className="pdx__done-mark" aria-hidden="true">
            <Check size={22} strokeWidth={3} />
          </span>
          <p className="pdx__done-title">Photo Received</p>
          <p className="pdx__done-body">
            A Master Electrician will look at it and call {fields.phone || 'you'} back with what
            it likely is and what it takes to fix. Usually same business day.
          </p>
          <p className="pdx__done-ref t-label">
            Reference&nbsp;
            <span className="t-num">FM-{String(Date.now()).slice(-6)}</span>
          </p>
          <button type="button" className="pdx__again sweep" onClick={reset}>
            Send another photo
          </button>
        </div>
      ) : (
        <form className="pdx__form" onSubmit={onSubmit} noValidate>
          <label
            className={`pdx__drop${dragging ? ' is-dragging' : ''}${file ? ' has-file' : ''}`}
            onDragEnter={(e) => {
              e.preventDefault();
              dragDepth.current += 1;
              setDragging(true);
            }}
            onDragOver={(e) => e.preventDefault()}
            onDragLeave={() => {
              dragDepth.current -= 1;
              if (dragDepth.current <= 0) setDragging(false);
            }}
            onDrop={onDrop}
          >
            <input
              ref={inputRef}
              type="file"
              accept="image/*"
              className="sr-only"
              onChange={(e) => acceptFile(e.target.files?.[0])}
            />

            {file ? (
              <span className="pdx__thumb-row">
                <img className="pdx__thumb" src={preview} alt="" />
                <span className="pdx__file">
                  <span className="pdx__file-name">{file.name}</span>
                  <span className="pdx__file-size t-num">
                    {(file.size / 1024 / 1024).toFixed(1)} MB · ready to send
                  </span>
                </span>
                <button
                  type="button"
                  className="pdx__clear"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    clearFile();
                  }}
                  aria-label="Remove photo"
                >
                  <X size={15} strokeWidth={2.4} />
                </button>
              </span>
            ) : (
              <span className="pdx__drop-inner">
                <span className="pdx__drop-icon" aria-hidden="true">
                  <ImageUp size={19} strokeWidth={1.9} />
                </span>
                <span className="pdx__drop-text">
                  <span className="pdx__drop-title">Add a photo of the problem</span>
                  <span className="pdx__drop-sub">
                    Drag one in, or browse — panel, fixture, outlet, sign
                  </span>
                </span>
              </span>
            )}
          </label>

          <textarea
            className="pdx__input pdx__textarea"
            placeholder="What is it doing? (Flickering, dead circuit, buzzing ballast…)"
            rows={2}
            value={fields.description}
            onChange={set('description')}
          />

          <div className="pdx__row">
            <input
              className="pdx__input"
              type="text"
              placeholder="Name"
              autoComplete="name"
              value={fields.name}
              onChange={set('name')}
            />
            <input
              className="pdx__input"
              type="tel"
              placeholder="Phone"
              autoComplete="tel"
              value={fields.phone}
              onChange={set('phone')}
            />
          </div>

          {error && (
            <p className="pdx__error" role="alert">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="btn btn--primary pdx__submit"
            disabled={status === 'sending'}
          >
            {status === 'sending' ? (
              <>
                <Loader2 size={15} strokeWidth={2.6} className="pdx__spin" aria-hidden="true" />
                Sending
              </>
            ) : (
              <>
                Send Photo For Diagnosis
                <ArrowRight size={15} strokeWidth={2.6} aria-hidden="true" />
              </>
            )}
          </button>

          <p className="pdx__note">
            <Lock size={11} strokeWidth={2.2} aria-hidden="true" />
            No cost, no obligation, and we don&rsquo;t share your info.
          </p>
        </form>
      )}
    </div>
  );
}
