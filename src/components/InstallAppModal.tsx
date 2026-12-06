import React, { useState } from 'react';
import {
  Check,
  Copy,
  Download,
  Monitor,
  Package,
  Smartphone,
  WifiOff,
  X,
} from 'lucide-react';
import { useOnlineStatus } from '../hooks/usePWAInstall';

interface InstallAppModalProps {
  isOpen: boolean;
  isInstallable: boolean;
  isInstalled: boolean;
  detectedPlatform: 'android' | 'ios' | 'desktop';
  onInstallClick: () => Promise<boolean>;
  onClose: () => void;
}

export const InstallAppModal: React.FC<InstallAppModalProps> = ({
  isOpen,
  isInstallable,
  isInstalled,
  detectedPlatform,
  onInstallClick,
  onClose,
}) => {
  const [tab, setTab] = useState<'mobile' | 'pc' | 'apk'>(
    detectedPlatform === 'desktop' ? 'pc' : 'mobile'
  );
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  if (!isOpen) return null;

  const appUrl =
    typeof window !== 'undefined' ? window.location.origin : 'https://dhagabazar.com';

  const bubblewrapCmd = `npx @bubblewrap/cli init --manifest=${appUrl}/manifest.webmanifest && npx @bubblewrap/cli build`;

  const copyText = (text: string, key: string) => {
    navigator.clipboard?.writeText(text);
    setCopiedKey(key);
    window.setTimeout(() => setCopiedKey(null), 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/55 backdrop-blur-[1px]">
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Install Dhaga Bazar App for Mobile and PC"
        className="w-full max-w-xl bg-white rounded-xl shadow-2xl border border-slate-200 overflow-hidden"
      >
        {/* Header */}
        <div className="px-5 py-3.5 bg-[#0B49A8] text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Download className="w-5 h-5" />
            <h2 className="text-[15px] font-bold">
              Install Dhaga Bazar (Mobile &amp; PC)
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close install dialog"
            className="p-1 rounded hover:bg-white/15 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 space-y-4">
          {/* App Identity Summary + 1-Tap Install Button */}
          <div className="p-3.5 rounded-lg bg-[#EEF5FF] border border-blue-100 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <img
                src="/pwa-192x192.png"
                alt="Dhaga Bazar App Icon"
                className="w-12 h-12 rounded-xl shadow-xs shrink-0"
              />
              <div>
                <div className="text-sm font-extrabold text-[#0F356E]">
                  Dhaga Bazar App
                </div>
                <div className="text-xs text-slate-600">
                  Standalone app for Android, iOS &amp; Windows/Mac PC
                </div>
              </div>
            </div>

            {isInstalled ? (
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-emerald-600 text-white text-xs font-bold">
                <Check className="w-4 h-4" />
                Installed
              </span>
            ) : isInstallable ? (
              <button
                type="button"
                onClick={async () => {
                  const accepted = await onInstallClick();
                  if (accepted) onClose();
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[#1565D8] hover:bg-[#0F53B9] text-white text-xs font-bold shadow-xs cursor-pointer transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>Install Now</span>
              </button>
            ) : null}
          </div>

          {/* Platform Tabs */}
          <div className="grid grid-cols-3 gap-1 p-1 bg-slate-100 rounded-lg">
            <button
              type="button"
              onClick={() => setTab('mobile')}
              className={`py-2 px-2 rounded-md text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                tab === 'mobile'
                  ? 'bg-white text-[#0F52BA] shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" />
              <span>Android / iOS</span>
            </button>
            <button
              type="button"
              onClick={() => setTab('pc')}
              className={`py-2 px-2 rounded-md text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                tab === 'pc'
                  ? 'bg-white text-[#0F52BA] shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Monitor className="w-3.5 h-3.5" />
              <span>PC (Win / Mac)</span>
            </button>
            <button
              type="button"
              onClick={() => setTab('apk')}
              className={`py-2 px-2 rounded-md text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                tab === 'apk'
                  ? 'bg-white text-[#0F52BA] shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Package className="w-3.5 h-3.5" />
              <span>APK / EXE Pack</span>
            </button>
          </div>

          {/* Tab Content */}
          {tab === 'mobile' && (
            <div className="space-y-3 text-xs text-slate-700 leading-relaxed">
              <div className="p-3.5 rounded-lg border border-slate-200 space-y-1.5">
                <div className="font-bold text-slate-900 text-[13px]">
                  Android (Chrome / Edge — Installs as WebAPK)
                </div>
                <ol className="list-decimal list-inside space-y-1 text-slate-600">
                  <li>
                    Open this app URL in <strong>Google Chrome</strong> on Android (use the direct Shared App URL outside any embedded preview frame).
                  </li>
                  <li>
                    Tap the <strong>⋮ Menu</strong> (top-right) and tap{' '}
                    <strong>Install app</strong> (or <strong>Add to Home screen</strong>).
                  </li>
                  <li>
                    Confirm <strong>Install</strong> — Android creates a standalone Dhaga Bazar app icon in your app drawer.
                  </li>
                </ol>
              </div>

              <div className="p-3.5 rounded-lg border border-slate-200 space-y-1.5">
                <div className="font-bold text-slate-900 text-[13px]">
                  iPhone / iPad (Safari)
                </div>
                <ol className="list-decimal list-inside space-y-1 text-slate-600">
                  <li>
                    Open this page in <strong>Safari</strong>.
                  </li>
                  <li>
                    Tap the <strong>Share</strong> button and choose{' '}
                    <strong>Add to Home Screen</strong>.
                  </li>
                </ol>
              </div>
            </div>
          )}

          {tab === 'pc' && (
            <div className="space-y-3 text-xs text-slate-700 leading-relaxed">
              <div className="p-3.5 rounded-lg border border-slate-200 space-y-1.5">
                <div className="font-bold text-slate-900 text-[13px]">
                  Windows, macOS &amp; Linux (Chrome or Microsoft Edge)
                </div>
                <ol className="list-decimal list-inside space-y-1 text-slate-600">
                  <li>
                    Click <strong>Install Now</strong> above (or click the{' '}
                    <strong>Install icon</strong> in your browser&apos;s address bar).
                  </li>
                  <li>
                    On Chrome/Edge menu: <strong>Cast, save, and share</strong> →{' '}
                    <strong>Install Dhaga Bazar</strong> (Edge: <strong>Apps</strong> →{' '}
                    <strong>Install this site as an app</strong>).
                  </li>
                  <li>
                    Dhaga Bazar opens in its own desktop window with a Desktop &amp; Start Menu / Applications shortcut.
                  </li>
                </ol>
              </div>
            </div>
          )}

          {tab === 'apk' && (
            <div className="space-y-3 text-xs text-slate-700 leading-relaxed">
              <div className="p-3.5 rounded-lg bg-amber-50 border border-amber-200 text-amber-900">
                This web workspace does not compile signed Android <code>.apk</code> binaries directly, but your live PWA manifest and service worker are ready to package into a real <code>.apk</code> (Android) or <code>.msix</code>/<code>.exe</code> (Windows PC).
              </div>

              <div className="p-3.5 rounded-lg border border-slate-200 space-y-2">
                <div className="font-bold text-slate-900 text-[13px]">
                  Generate Downloadable APK / Windows Installer
                </div>
                <p className="text-slate-600">
                  Option 1 (No coding): Open{' '}
                  <span className="font-semibold text-[#0F52BA]">pwabuilder.com</span>{' '}
                  and paste your app URL below to download a signed Android{' '}
                  <strong>.apk</strong> or Windows <strong>.msix</strong> package:
                </p>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    readOnly
                    value={appUrl}
                    className="flex-1 px-2.5 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded font-mono text-slate-700"
                  />
                  <button
                    type="button"
                    onClick={() => copyText(appUrl, 'url')}
                    className="px-2.5 py-1.5 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold flex items-center gap-1 cursor-pointer"
                  >
                    {copiedKey === 'url' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy URL</span>
                      </>
                    )}
                  </button>
                </div>

                <p className="text-slate-600 pt-1">
                  Option 2 (Android CLI via Bubblewrap):
                </p>
                <div className="flex items-center gap-2">
                  <code className="flex-1 px-2.5 py-1.5 text-[11px] bg-slate-900 text-slate-100 rounded overflow-x-auto whitespace-nowrap">
                    {bubblewrapCmd}
                  </code>
                  <button
                    type="button"
                    onClick={() => copyText(bubblewrapCmd, 'cmd')}
                    className="px-2.5 py-1.5 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold flex items-center gap-1 cursor-pointer shrink-0"
                  >
                    {copiedKey === 'cmd' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();
  if (isOnline) return null;

  return (
    <div className="fixed bottom-4 left-4 z-50 flex items-center gap-2 rounded-lg bg-amber-600 px-3.5 py-2 text-xs font-semibold text-white shadow-lg">
      <WifiOff className="w-4 h-4" />
      <span>Offline Mode — Cached store data active</span>
    </div>
  );
};
