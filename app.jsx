import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Home, Image as ImageIcon, Play, Plus, Upload, User } from "lucide-react";

/**
 * CultreReem iOS Demo – Zero-backend React prototype shell
 * --------------------------------------------------------
 * What this gives you (v1):
 *  - iPhone-sized frame (390×844) with safe-area padding and bottom tab bar
 *  - Image uploader (drag & drop or click) that stores images locally (localStorage)
 *  - Gallery grid for managing uploaded screens
 *  - Tap "Prototype" tab to play a swipeable, full-screen slideshow (left/right)
 *  - Light UI chrome: status bar, header, and tab bar
 *  - No backend, no build step assumed – purely client-side demo
 *
 * How to use:
 *  1) Click the uploader (Home tab) and add your design images (PNGs/JPGs).
 *  2) Reorder by drag is coming in a later iteration; for now, use the simple controls.
 *  3) Switch to the Prototype tab to demo the flow; swipe or tap edges to navigate.
 *
 * Notes:
 *  - Images persist between reloads via localStorage (base64). Clear via Profile tab.
 *  - Keep images under ~4–6MB each for snappy performance.
 */

// --- Utilities ---
const LS_KEY = "cultreReem.images.v1";

function useLocalImages() {
  const [images, setImages] = useState([] as string[]);

  // load
  useEffect(() => {
    try {
      const raw = localStorage.getItem(LS_KEY);
      if (raw) setImages(JSON.parse(raw));
    } catch (_) {}
  }, []);

  // save
  useEffect(() => {
    try {
      localStorage.setItem(LS_KEY, JSON.stringify(images));
    } catch (_) {}
  }, [images]);

  return { images, setImages };
}

const iPhoneClass = "relative mx-auto w-[390px] h-[844px] rounded-[56px] shadow-2xl overflow-hidden bg-white border border-gray-200";
const safeAreaClass = "absolute inset-0 flex flex-col";

function StatusBar() {
  return (
    <div className="h-11 flex items-center justify-between px-4 text-[11px] text-gray-800">
      <span>9:41</span>
      <div className="w-28 h-5 bg-black/80 rounded-b-2xl mx-auto" />
      <div className="flex items-center gap-1">
        <div className="w-3 h-3 rounded-full bg-gray-900" />
        <div className="w-4 h-3 bg-gray-900" />
        <div className="w-5 h-3 bg-gray-900" />
      </div>
    </div>
  );
}

function Header({ title, right }: { title: string; right?: React.ReactNode }) {
  return (
    <div className="px-4 py-3 flex items-center justify-between border-b border-gray-100">
      <div className="font-semibold text-gray-900 text-lg">{title}</div>
      <div>{right}</div>
    </div>
  );
}

function TabBar({ tab, setTab }: { tab: string; setTab: (t: string) => void }) {
  const Item = ({ id, icon, label }: { id: string; icon: React.ReactNode; label: string }) => (
    <button
      onClick={() => setTab(id)}
      className={`flex flex-col items-center justify-center flex-1 py-2 ${
        tab === id ? "text-gray-900" : "text-gray-400"
      }`}
      aria-label={label}
    >
      {icon}
      <span className="text-[11px] mt-1">{label}</span>
    </button>
  );

  return (
    <div className="h-16 border-t border-gray-100 grid grid-cols-3 bg-white/95 backdrop-blur-sm">
      <Item id="home" label="Home" icon={<Home size={20} />} />
      <Item id="prototype" label="Prototype" icon={<Play size={20} />} />
      <Item id="profile" label="Profile" icon={<User size={20} />} />
    </div>
  );
}

function Dropzone({ onFiles }: { onFiles: (files: FileList) => void }) {
  const [active, setActive] = useState(false);
  const ref = useRef<HTMLInputElement | null>(null);

  return (
    <div
      onDragOver={(e) => { e.preventDefault(); setActive(true); }}
      onDragLeave={() => setActive(false)}
      onDrop={(e) => {
        e.preventDefault(); setActive(false);
        if (e.dataTransfer.files?.length) onFiles(e.dataTransfer.files);
      }}
      className={`rounded-2xl border-2 border-dashed p-6 text-center cursor-pointer transition ${
        active ? "border-gray-900 bg-gray-50" : "border-gray-200 hover:border-gray-300"
      }`}
      onClick={() => ref.current?.click()}
    >
      <input
        ref={ref}
        type="file"
        accept="image/*"
        className="hidden"
        multiple
        onChange={(e) => e.target.files && onFiles(e.target.files)}
      />
      <div className="mx-auto w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center">
        <Upload size={20} />
      </div>
      <div className="mt-3 font-medium">Drop your design images here</div>
      <div className="text-sm text-gray-500">or click to browse</div>
    </div>
  );
}

function toBase64(file: File) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function HomeScreen({ images, setImages }: { images: string[]; setImages: (v: string[]) => void }) {
  async function handleFiles(files: FileList) {
    const arr = Array.from(files).filter(f => f.type.startsWith("image/"));
    const encoded = await Promise.all(arr.map(toBase64));
    setImages([...
      images,
      ...encoded
    ]);
  }

  function remove(idx: number) {
    const next = images.slice();
    next.splice(idx, 1);
    setImages(next);
  }

  return (
    <div className="flex-1 overflow-y-auto px-4 pb-4">
      <div className="py-3" />
      <Dropzone onFiles={handleFiles} />

      <div className="mt-6 mb-2 font-medium text-gray-700 flex items-center gap-2">
        <ImageIcon size={18} /> Uploaded Screens ({images.length})
      </div>
      {images.length === 0 ? (
        <div className="text-sm text-gray-500">No images yet. Add some to begin prototyping.</div>
      ) : (
        <div className="grid grid-cols-3 gap-2">
          {images.map((src, i) => (
            <div key={i} className="relative group">
              <img src={src} alt={`screen-${i}`} className="w-full h-28 object-cover rounded-lg border border-gray-200" />
              <button
                onClick={() => remove(i)}
                className="absolute top-1 right-1 text-[10px] bg-white/90 border border-gray-200 rounded-md px-2 py-0.5 opacity-0 group-hover:opacity-100 transition"
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      )}

      <div className="h-24" />
    </div>
  );
}

function PrototypeScreen({ images }: { images: string[] }) {
  const [index, setIndex] = useState(0);
  const has = images.length > 0;

  useEffect(() => { if (index > images.length - 1) setIndex(0); }, [images.length]);

  function next() { if (!has) return; setIndex((i) => (i + 1) % images.length); }
  function prev() { if (!has) return; setIndex((i) => (i - 1 + images.length) % images.length); }

  const handlers = {
    onClick: (e: React.MouseEvent) => {
      const x = e.nativeEvent.offsetX;
      const half = (e.target as HTMLDivElement).clientWidth / 2;
      if (x < half) prev(); else next();
    },
  };

  const variants = {
    enter: (dir: number) => ({ x: dir > 0 ? 300 : -300, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({ x: dir > 0 ? -300 : 300, opacity: 0 }),
  };

  const [direction, setDirection] = useState(0);

  function swipeTo(dir: number) {
    if (!has) return;
    setDirection(dir);
    dir > 0 ? next() : prev();
  }

  return (
    <div className="flex-1 relative bg-black" {...handlers}>
      {!has ? (
        <div className="absolute inset-0 flex items-center justify-center text-white/70 text-sm px-8 text-center">
          Add images on the Home tab to start the demo.
        </div>
      ) : (
        <div className="absolute inset-0">
          <AnimatePresence custom={direction} mode="popLayout">
            <motion.img
              key={index}
              src={images[index]}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ type: "spring", stiffness: 300, damping: 30, mass: 0.6 }}
              className="w-full h-full object-contain bg-black"
              draggable={false}
              onDragStart={(e) => e.preventDefault()}
            />
          </AnimatePresence>
          {/* Tap zones */}
          <div className="absolute inset-0 grid grid-cols-2">
            <button className="h-full" onClick={() => swipeTo(-1)} aria-label="Prev" />
            <button className="h-full" onClick={() => swipeTo(1)} aria-label="Next" />
          </div>
        </div>
      )}
    </div>
  );
}

function ProfileScreen({ onClear }: { onClear: () => void }) {
  return (
    <div className="flex-1 overflow-y-auto px-4 pb-4">
      <div className="py-4 space-y-4">
        <div className="p-4 rounded-2xl border border-gray-200">
          <div className="font-medium">About this demo</div>
          <p className="text-sm text-gray-600 mt-1">
            This is a zero-backend prototype shell tailored for iOS-sized demos. Add your design
            images and flip to the <span className="font-medium">Prototype</span> tab to walk stakeholders through the flow.
          </p>
        </div>
        <div className="p-4 rounded-2xl border border-gray-200">
          <div className="font-medium mb-2">Storage</div>
          <p className="text-sm text-gray-600 mb-3">Images persist via localStorage on this device.</p>
          <button
            onClick={onClear}
            className="px-3 py-2 rounded-xl border border-gray-200 hover:bg-gray-50 text-sm"
          >
            Clear all images
          </button>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const { images, setImages } = useLocalImages();
  const [tab, setTab] = useState<string>("home");

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-gray-100 to-gray-50 py-6">
      <div className={iPhoneClass}>
        <div className={safeAreaClass}>
          <StatusBar />

          {tab === "home" && <Header title="CultreReem" right={<Plus size={20} className="text-gray-400" />} />}
          {tab === "prototype" && <Header title="Prototype" />}
          {tab === "profile" && <Header title="Profile" />}

          {tab === "home" && <HomeScreen images={images} setImages={setImages} />}
          {tab === "prototype" && <PrototypeScreen images={images} />}
          {tab === "profile" && <ProfileScreen onClear={() => setImages([])} />}

          <TabBar tab={tab} setTab={setTab} />
        </div>
      </div>

      {/* Helper: quick instructions below the phone frame */}
      <div className="max-w-[390px] mx-auto text-center text-xs text-gray-500 mt-4 px-4">
        Tip: Add your Figma/Sketch exports on <span className="font-medium">Home</span>, then demo on <span className="font-medium">Prototype</span>. Swipe or tap edges.
      </div>
    </div>
  );
}
