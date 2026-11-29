import { useState, ChangeEvent, FormEvent } from 'react';
import {
  Camera,
  CheckCircle2,
  FileText,
  Lock,
  MapPin,
  MessageCircle,
  Mic,
  ShieldCheck,
  Square,
  Upload,
  X
} from 'lucide-react';
import {
  CivicPromise,
  EvidenceItem,
  EvidenceMedium,
  LanguageCode,
  ObservationType
} from '../types';
import { UiDictionary } from '../data/translations';
import {
  captureLocationWithFallback,
  compressImageForLowBandwidth,
  CompressedImageResult
} from '../utils/imageCompress';

interface EvidenceSubmitModalProps {
  promise: CivicPromise;
  language: LanguageCode;
  t: UiDictionary;
  onClose: () => void;
  onSubmitEvidence: (item: EvidenceItem) => void;
  onShareSubmittedEvidence?: (promise: CivicPromise, item: EvidenceItem) => void;
}

const OBSERVATION_TYPES: ObservationType[] = [
  'Ongoing Work',
  'Completed',
  'Stalled/Abandoned',
  'Official Budget Record'
];

const EVIDENCE_TYPES: EvidenceMedium[] = [
  'Photo Upload',
  'Audio Note',
  'Public Document Link'
];

export function EvidenceSubmitModal({
  promise,
  language,
  t,
  onClose,
  onSubmitEvidence,
  onShareSubmittedEvidence
}: EvidenceSubmitModalProps) {
  const [observationType, setObservationType] = useState<ObservationType>('Ongoing Work');
  const [evidenceType, setEvidenceType] = useState<EvidenceMedium>('Photo Upload');
  const [description, setDescription] = useState('');
  const [documentUrl, setDocumentUrl] = useState('');
  const [compressedImage, setCompressedImage] = useState<CompressedImageResult | null>(null);
  const [compressing, setCompressing] = useState(false);
  const [recordingAudio, setRecordingAudio] = useState(false);
  const [audioDuration, setAudioDuration] = useState<number>(0);
  const [coordinates, setCoordinates] = useState<string>('');
  const [capturedAt, setCapturedAt] = useState<string>('');
  const [locationSource, setLocationSource] = useState<'gps' | 'fallback' | null>(null);
  const [capturingGps, setCapturingGps] = useState(false);
  const [formError, setFormError] = useState<string>('');
  const [submittedItem, setSubmittedItem] = useState<EvidenceItem | null>(null);

  const handlePhotoChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setFormError('');
    setCompressing(true);
    try {
      const result = await compressImageForLowBandwidth(file);
      setCompressedImage(result);
    } catch {
      setFormError('Unable to read or compress that image. Please choose a JPG or PNG photo.');
    } finally {
      setCompressing(false);
    }
  };

  const handleToggleAudioNote = () => {
    if (recordingAudio) {
      setRecordingAudio(false);
      if (audioDuration === 0) {
        setAudioDuration(24);
      }
    } else {
      setRecordingAudio(true);
      setAudioDuration(28);
    }
  };

  const handleCaptureGps = async () => {
    setCapturingGps(true);
    setFormError('');
    const result = await captureLocationWithFallback(promise.state);
    setCoordinates(result.coordinates);
    setCapturedAt(result.capturedAt);
    setLocationSource(result.source);
    setCapturingGps(false);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (description.trim().length < 10) {
      setFormError('Please provide a short field description (at least 10 characters).');
      return;
    }

    if (evidenceType === 'Public Document Link' && !documentUrl.trim().startsWith('http')) {
      setFormError('Please enter a valid public document URL starting with http:// or https://.');
      return;
    }

    if (!coordinates || !capturedAt) {
      setFormError('Please tap "Capture GPS Location & Timestamp" before submitting.');
      return;
    }

    const suggestedStatus =
      observationType === 'Completed'
        ? 'Kept'
        : observationType === 'Stalled/Abandoned'
          ? 'Stalled'
          : observationType === 'Ongoing Work'
            ? 'In the Works'
            : undefined;

    const newEvidence: EvidenceItem = {
      id: `sub-${Date.now()}`,
      promiseId: promise.id,
      observationType,
      evidenceType,
      description: description.trim(),
      coordinates,
      capturedAt,
      imageUrl: evidenceType === 'Photo Upload' ? compressedImage?.dataUrl : undefined,
      compressionNote:
        evidenceType === 'Photo Upload' && compressedImage
          ? `Compressed ${compressedImage.originalKb}KB -> ${compressedImage.compressedKb}KB (${compressedImage.savedPercent}% saved)`
          : undefined,
      documentUrl: evidenceType === 'Public Document Link' ? documentUrl.trim() : undefined,
      audioDurationSec: evidenceType === 'Audio Note' ? Math.max(15, audioDuration || 28) : undefined,
      status: 'Pending',
      suggestedStatus
    };

    onSubmitEvidence(newEvidence);
    setSubmittedItem(newEvidence);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-end sm:items-center justify-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="submit-evidence-title"
    >
      <div className="bg-white dark:bg-slate-900 w-full sm:max-w-lg max-h-[92vh] rounded-t-3xl sm:rounded-2xl border border-slate-200 dark:border-slate-800 flex flex-col overflow-hidden">
        <div className="flex items-start justify-between gap-3 px-4 sm:px-6 py-4 border-b border-slate-200 dark:border-slate-800">
          <div className="min-w-0">
            <p className="text-xs font-semibold text-teal-700 dark:text-teal-400">
              {promise.officialName} · {promise.state}
            </p>
            <h2 id="submit-evidence-title" className="text-lg font-bold text-slate-900 dark:text-slate-100">
              {t.submitEvidence}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.close}
            className="min-h-[44px] min-w-[44px] rounded-xl flex items-center justify-center text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="overflow-y-auto px-4 sm:px-6 py-5">
          {submittedItem ? (
            <div className="py-6 text-center space-y-4">
              <div className="w-12 h-12 rounded-full bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-400 flex items-center justify-center mx-auto border border-teal-200 dark:border-teal-800">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div className="space-y-2">
                <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                  Submission Logged
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {t.submittedSuccess}
                </p>
              </div>
              {onShareSubmittedEvidence && (
                <button
                  type="button"
                  onClick={() => onShareSubmittedEvidence(promise, submittedItem)}
                  className="w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 dark:bg-teal-600 dark:hover:bg-teal-500 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Share Street Proof to WhatsApp Group / Status</span>
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                className="w-full min-h-[44px] rounded-xl bg-slate-900 dark:bg-slate-800 text-white text-sm font-semibold hover:bg-slate-800 dark:hover:bg-slate-700 transition-colors"
              >
                {t.close}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <p className="text-xs text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80 rounded-xl p-3">
                {promise.translations[language].summary}
              </p>

              {/* Observation Type */}
              <div className="space-y-1.5">
                <label
                  htmlFor="obs-type"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                >
                  {t.observationType}
                </label>
                <select
                  id="obs-type"
                  value={observationType}
                  onChange={(e) => setObservationType(e.target.value as ObservationType)}
                  className="w-full min-h-[44px] rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 text-sm text-slate-900 dark:text-slate-100 focus:outline-2 focus:outline-teal-600"
                >
                  {OBSERVATION_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              {/* Evidence Medium */}
              <div className="space-y-1.5">
                <span className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  {t.evidenceType}
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {EVIDENCE_TYPES.map((medium) => {
                    const active = evidenceType === medium;
                    return (
                      <button
                        key={medium}
                        type="button"
                        onClick={() => setEvidenceType(medium)}
                        className={`min-h-[44px] px-2 py-2 rounded-xl text-xs font-semibold border flex flex-col items-center justify-center gap-1 transition-colors ${
                          active
                            ? 'bg-slate-900 dark:bg-teal-600 text-white border-slate-900 dark:border-teal-600'
                            : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'
                        }`}
                      >
                        {medium === 'Photo Upload' && <Camera className="w-4 h-4" aria-hidden="true" />}
                        {medium === 'Audio Note' && <Mic className="w-4 h-4" aria-hidden="true" />}
                        {medium === 'Public Document Link' && (
                          <FileText className="w-4 h-4" aria-hidden="true" />
                        )}
                        <span className="truncate max-w-full">
                          {medium === 'Photo Upload'
                            ? 'Photo'
                            : medium === 'Audio Note'
                              ? 'Audio'
                              : 'Doc Link'}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Medium-Specific Input */}
              {evidenceType === 'Photo Upload' && (
                <div className="space-y-2 border border-slate-200 dark:border-slate-700 rounded-xl p-3 bg-slate-50 dark:bg-slate-800/50">
                  <label className="flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-xs font-semibold text-slate-800 dark:text-slate-200 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800">
                    <Upload className="w-4 h-4 text-teal-700 dark:text-teal-400" aria-hidden="true" />
                    <span>{compressing ? 'Compressing for low-data...' : 'Select Site Photo (Auto-Compressed)'}</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handlePhotoChange}
                      className="sr-only"
                    />
                  </label>
                  {compressedImage && (
                    <div className="space-y-2">
                      <img
                        src={compressedImage.dataUrl}
                        alt="Compressed field preview"
                        className="w-full h-36 object-cover rounded-lg border border-slate-200 dark:border-slate-700"
                      />
                      <p className="text-xs font-medium text-teal-800 dark:text-teal-400 tabular-nums">
                        Low-Bandwidth Compression: {compressedImage.originalKb} KB →{' '}
                        {compressedImage.compressedKb} KB ({compressedImage.savedPercent}% data saved)
                      </p>
                    </div>
                  )}
                </div>
              )}

              {evidenceType === 'Audio Note' && (
                <div className="border border-slate-200 dark:border-slate-700 rounded-xl p-3 bg-slate-50 dark:bg-slate-800/50 flex items-center justify-between gap-3">
                  <div className="text-xs text-slate-700 dark:text-slate-300">
                    {recordingAudio
                      ? 'Recording field voice note...'
                      : audioDuration > 0
                        ? `Audio clip ready (${audioDuration}s · Low-bitrate opus)`
                        : 'Tap to record a short voice observation'}
                  </div>
                  <button
                    type="button"
                    onClick={handleToggleAudioNote}
                    className={`min-h-[44px] px-3 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 shrink-0 ${
                      recordingAudio
                        ? 'bg-rose-700 text-white'
                        : 'bg-slate-900 dark:bg-teal-600 text-white hover:bg-slate-800 dark:hover:bg-teal-500'
                    }`}
                  >
                    {recordingAudio ? (
                      <>
                        <Square className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                        <span>Stop</span>
                      </>
                    ) : (
                      <>
                        <Mic className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{audioDuration > 0 ? 'Re-record' : 'Record'}</span>
                      </>
                    )}
                  </button>
                </div>
              )}

              {evidenceType === 'Public Document Link' && (
                <div className="space-y-1.5">
                  <label htmlFor="doc-url" className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                    Public Document / Gazette URL
                  </label>
                  <input
                    id="doc-url"
                    type="url"
                    value={documentUrl}
                    onChange={(e) => setDocumentUrl(e.target.value)}
                    placeholder="https://budget-office.gov.ng/..."
                    className="w-full min-h-[44px] rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 text-sm text-slate-900 dark:text-slate-100 focus:outline-2 focus:outline-teal-600"
                  />
                </div>
              )}

              {/* Short Description */}
              <div className="space-y-1.5">
                <label htmlFor="field-desc" className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  {t.shortDescription}
                </label>
                <textarea
                  id="field-desc"
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe what you observed on site (e.g., clinic roof panels installed, contractor equipment active)..."
                  className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 p-3 text-sm text-slate-900 dark:text-slate-100 focus:outline-2 focus:outline-teal-600"
                />
              </div>

              {/* Automatic GPS Capture */}
              <div className="space-y-2">
                <button
                  type="button"
                  onClick={handleCaptureGps}
                  disabled={capturingGps}
                  className="w-full min-h-[44px] px-4 py-2 rounded-xl border border-teal-700 dark:border-teal-600 bg-teal-50 dark:bg-teal-950/60 text-teal-900 dark:text-teal-300 text-xs font-semibold hover:bg-teal-100 dark:hover:bg-teal-900/60 inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>
                    {capturingGps
                      ? 'Acquiring coordinates...'
                      : coordinates
                        ? t.gpsCaptured
                        : t.captureGps}
                  </span>
                </button>
                {coordinates && (
                  <p className="text-xs text-slate-600 dark:text-slate-400 tabular-nums text-center">
                    {coordinates} · {capturedAt}{' '}
                    {locationSource === 'fallback' ? '(Area Reference)' : '(Device GPS)'}
                  </p>
                )}
              </div>

              {/* Privacy Notice */}
              <div className="flex items-start gap-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80 p-3 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                <Lock className="w-4 h-4 text-teal-700 dark:text-teal-400 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{t.privacyNotice}</span>
              </div>

              {formError && (
                <p className="text-xs font-semibold text-rose-700 dark:text-rose-300 bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 rounded-xl p-3">
                  {formError}
                </p>
              )}

              <button
                type="submit"
                className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-slate-900 dark:bg-teal-600 text-white text-sm font-semibold hover:bg-slate-800 dark:hover:bg-teal-500 inline-flex items-center justify-center gap-2 transition-colors"
              >
                <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                <span>{t.submitForReview}</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
