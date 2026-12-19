import { useEffect, useRef, useState } from 'react';
import { getCameraImage } from '../assets';
import { AppShell } from '../components/AppShell';
import { VisionCanvas } from '../components/VisionCanvas';

const CAMERA_OPTIONS = [
  { id: 'CAM-001', label: 'CAM-001 — Coimbatore Highway', imageKey: 'cam_001', counts: { cars: 14, motorcycles: 9, trucks: 4, pedestrians: 2 } },
  { id: 'CAM-002', label: 'CAM-002 — Rural Road Section A', imageKey: 'cam_002', counts: { cars: 5, motorcycles: 6, trucks: 1, pedestrians: 1 } },
  { id: 'CAM-003', label: 'CAM-003 — Highway Junction', imageKey: 'cam_003', counts: { cars: 22, motorcycles: 14, trucks: 9, pedestrians: 3 } },
  { id: 'CAM-004', label: 'CAM-004 — Pedestrian Crossing', imageKey: 'cam_004', counts: { cars: 8, motorcycles: 7, trucks: 2, pedestrians: 11 } },
  { id: 'CAM-005', label: 'CAM-005 — Road Inspection Zone', imageKey: 'cam_005', counts: { cars: 6, motorcycles: 4, trucks: 5, pedestrians: 1 } },
];

export function LiveVisionPage() {
  const [selectedCamId, setSelectedCamId] = useState('CAM-001');
  const [status, setStatus] = useState('STANDBY');
  const [tick, setTick] = useState(0);
  const [uploadedUrl, setUploadedUrl] = useState(null);
  const stageRef = useRef(null);

  const selectedCam = CAMERA_OPTIONS.find((c) => c.id === selectedCamId) || CAMERA_OPTIONS[0];

  useEffect(() => {
    if (status !== 'ACTIVE') return;
    const t = setInterval(() => setTick((v) => v + 1), 600);
    return () => clearInterval(t);
  }, [status]);

  const handleUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (uploadedUrl) URL.revokeObjectURL(uploadedUrl);
    setUploadedUrl(URL.createObjectURL(file));
  };

  const handleReset = () => {
    setStatus('STANDBY');
    setTick(0);
    if (uploadedUrl) {
      URL.revokeObjectURL(uploadedUrl);
      setUploadedUrl(null);
    }
  };

  const handleFullscreen = () => {
    if (stageRef.current?.requestFullscreen) {
      stageRef.current.requestFullscreen();
    }
  };

  return (
    <AppShell
      title="AI Detection Centre"
      badgeText="DEMO SIMULATION"
      badgeTone="warning"
      sidebarFooterTitle="DEMO SIMULATION"
      sidebarFooterSubtitle="YOLO + OpenCV Overlay"
      headerActions={
        <span className="hidden xl:inline font-mono text-mono-sm text-on-surface-variant">
          Red: High-Risk • Blue: Tracked • Green: Normal • Amber: Warning
        </span>
      }
    >
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-gutter-md">
        <section className="xl:col-span-8 flex flex-col gap-gutter-md">
          <div className="bg-surface-container border border-outline rounded-md p-3 flex flex-wrap items-center justify-between gap-3 shadow-sm">
            <div className="flex flex-wrap items-center gap-2">
              <select
                aria-label="Select camera feed"
                value={selectedCamId}
                onChange={(e) => {
                  setSelectedCamId(e.target.value);
                  setUploadedUrl(null);
                }}
                className="rounded bg-surface-container-high border border-outline px-3 py-2 text-body-md text-on-surface focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                {CAMERA_OPTIONS.map((cam) => (
                  <option key={cam.id} value={cam.id}>
                    {cam.label}
                  </option>
                ))}
              </select>

              <label className="inline-flex items-center gap-1.5 px-3 py-2 rounded bg-surface-container-high border border-outline text-on-surface font-label text-label-lg cursor-pointer hover:border-primary">
                <span className="material-symbols-outlined text-[18px]">upload_file</span>
                <span>Upload MP4 Video</span>
                <input
                  type="file"
                  accept="video/mp4,video/*"
                  onChange={handleUpload}
                  className="hidden"
                />
              </label>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setStatus('ACTIVE')}
                className="px-4 py-2 rounded bg-primary text-on-primary font-label text-label-lg hover:opacity-95"
              >
                Start AI Analysis
              </button>
              <button
                type="button"
                onClick={() => setStatus('PAUSED')}
                className="px-3 py-2 rounded bg-surface-container-high border border-outline text-on-surface font-label text-label-lg hover:border-primary"
              >
                Pause
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="px-3 py-2 rounded bg-surface-container-high border border-outline text-on-surface font-label text-label-lg hover:border-primary"
              >
                Reset
              </button>
              <button
                type="button"
                onClick={handleFullscreen}
                aria-label="Fullscreen"
                className="w-9 h-9 rounded bg-surface-container-high border border-outline text-on-surface flex items-center justify-center hover:border-primary"
              >
                <span className="material-symbols-outlined text-[18px]">fullscreen</span>
              </button>
            </div>
          </div>

          <div
            ref={stageRef}
            className="relative rounded-md overflow-hidden border border-outline bg-surface-navy shadow-sm"
          >
            {uploadedUrl ? (
              <video
                src={uploadedUrl}
                controls
                autoPlay
                className="w-full h-[420px] object-cover"
              />
            ) : (
              <img
                src={getCameraImage(selectedCam.imageKey)}
                alt={selectedCam.label}
                className="w-full h-[420px] object-cover"
              />
            )}
            <VisionCanvas active={status === 'ACTIVE'} tick={tick} />
            <div className="absolute top-3 left-3 bg-surface-navy/90 border border-outline/40 px-3 py-1 rounded-sm font-mono text-mono-sm text-electric-blue">
              {status === 'ACTIVE'
                ? 'DEMO SIMULATION • AI OVERLAY ACTIVE'
                : status === 'PAUSED'
                ? 'DEMO SIMULATION • PAUSED'
                : 'DEMO SIMULATION • STANDBY'}
            </div>
          </div>
        </section>

        <aside className="xl:col-span-4 flex flex-col gap-gutter-md">
          <article className="bg-surface-container border border-outline rounded-md p-[20px] shadow-sm flex flex-col gap-3">
            <h2 className="font-title text-title-md text-on-surface border-b border-outline-variant pb-2">
              Object Classification (DEMO)
            </h2>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-surface-container-high border border-outline rounded p-3">
                <span className="font-label text-label-sm text-on-surface-variant block">Cars</span>
                <span className="font-kpi text-kpi-lg text-on-surface tabular-nums">{selectedCam.counts.cars}</span>
              </div>
              <div className="bg-surface-container-high border border-outline rounded p-3">
                <span className="font-label text-label-sm text-on-surface-variant block">Motorcycles</span>
                <span className="font-kpi text-kpi-lg text-on-surface tabular-nums">{selectedCam.counts.motorcycles}</span>
              </div>
              <div className="bg-surface-container-high border border-outline rounded p-3">
                <span className="font-label text-label-sm text-on-surface-variant block">Trucks</span>
                <span className="font-kpi text-kpi-lg text-on-surface tabular-nums">{selectedCam.counts.trucks}</span>
              </div>
              <div className="bg-surface-container-high border border-outline rounded p-3">
                <span className="font-label text-label-sm text-on-surface-variant block">Pedestrians</span>
                <span className="font-kpi text-kpi-lg text-on-surface tabular-nums">{selectedCam.counts.pedestrians}</span>
              </div>
            </div>
          </article>

          <article className="bg-surface-container border border-outline rounded-md p-[20px] shadow-sm flex flex-col gap-2">
            <h2 className="font-title text-title-md text-on-surface border-b border-outline-variant pb-2">
              Overlay Legend
            </h2>
            <div className="flex flex-col gap-2 font-body text-table-md">
              <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-sm bg-error shrink-0" /><span>Red: High-risk object / wrong-way event</span></div>
              <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-sm bg-primary shrink-0" /><span>Blue: Tracked vehicle (ID + confidence)</span></div>
              <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-sm bg-success shrink-0" /><span>Green: Normal lane flow</span></div>
              <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-sm bg-warning shrink-0" /><span>Amber: Warning / speed-risk indicator</span></div>
            </div>
          </article>
        </aside>
      </div>
    </AppShell>
  );
}
