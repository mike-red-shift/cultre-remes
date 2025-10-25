import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Home, Image as ImageIcon, Play, Plus, Upload, User } from "lucide-react";
import Landing from "./Landing.jsx";
import EmailVerify from "./EmailVerify.jsx";
import AccountReady from "./AccountReady.jsx";
import FigoIntro from "./FigoIntro.jsx";
import FigoWelcome from "./FigoWelcome.jsx";
import FigoSharing from "./FigoSharing.jsx";

const LS_KEY = "cultreReem.images.v1";

function useLocalImages() {
  const [images, setImages] = useState([]);

  useEffect(() => {
    const raw = localStorage.getItem(LS_KEY);
    if (raw) setImages(JSON.parse(raw));
  }, []);

  useEffect(() => {
    localStorage.setItem(LS_KEY, JSON.stringify(images));
  }, [images]);

  return { images, setImages };
}

const iPhoneClass =
  "relative mx-auto w-[390px] h-[844px] rounded-[56px] shadow-2xl overflow-hidden bg-white border border-gray-200";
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

function Header({ title, right }) {
  return (
    <div className="px-4 py-3 flex items-center justify-between border-b border-gray-100">
      <div className="font-semibold text-gray-900 text-lg">{title}</div>
      <div>{right}</div>
    </div>
  );
}

function TabBar({ tab, setTab }) {
  const Item = ({ id, icon, label }) => (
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

function Dropzone({ onFiles }) {
  const [active, setActive] = useState(false);
  const ref = useRef(null);

  return (
    <div
      onDragOver={(e) => {
        e.preventDefault();
        setActive(true);
      }}
      onDragLeave={() => setActive(false)}
      onDrop={(e) => {
        e.preventDefault();
        setActive(false);
        if (e.dataTransfer.files && e.dataTransfer.files.length) {
          onFiles(e.dataTransfer.files);
        }
      }}
      className={`rounded-2xl border-2 border-dashed p-6 text-center cursor-pointer transition ${
        active ? "border-gray-900 bg-gray-50" : "border-gray-200 hover:border-gray-300"
      }`}
      onClick={() => ref.current && ref.current.click()}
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

function toBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function HomeScreen({ images, setImages }) {
  async function handleFiles(files) {
    const arr = Array.from(files).filter((f) => f.type.startsWith("image/"));
    const encoded = await Promise.all(arr.map(toBase64));
    setImages([...images, ...encoded]);
  }

  function remove(idx) {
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
              <img
                src={src}
                alt={`screen-${i}`}
                className="w-full h-28 object-cover rounded-lg border border-gray-200"
              />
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

function PrototypeScreen({ images }) {
  const [index, setIndex] = useState(0);
  const has = images.length > 0;

  useEffect(() => {
    if (index > images.length - 1) setIndex(0);
  }, [images.length, index]);

  function next() {
    if (!has) return;
    setIndex((i) => (i + 1) % images.length);
  }
  function prev() {
    if (!has) return;
    setIndex((i) => (i - 1 + images.length) % images.length);
  }

  const variants = {
    enter: (dir) => ({ x: dir > 0 ? 300 : -300, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir) => ({ x: dir > 0 ? -300 : 300, opacity: 0 }),
  };

  const [direction, setDirection] = useState(0);

  function swipeTo(dir) {
    if (!has) return;
    setDirection(dir);
    if (dir > 0) next();
    else prev();
  }

  const handleClick = (e) => {
    const target = e.currentTarget;
    const x = e.nativeEvent.offsetX;
    const half = target.clientWidth / 2;
    if (x < half) swipeTo(-1);
    else swipeTo(1);
  };

  return (
    <div className="flex-1 relative bg-black" onClick={handleClick}>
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
        </div>
      )}
    </div>
  );
}

function ProfileScreen({ onClear }) {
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
  const [tab, setTab] = useState("home");
  const [homeStage, setHomeStage] = useState("landing"); // 'landing' | 'email'

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-gray-100 to-gray-50 py-6">
      <div className={iPhoneClass}>
        <div className={safeAreaClass}>
          <StatusBar />

          {tab === "home" && (
  <Header
    title={
      homeStage === "landing"
        ? "CultreReem"
        : homeStage === "email"
        ? "Create account"
        : "Account ready"
    }
    right={<Plus size={20} className="text-gray-400" />}
  />
)}

{tab === "home" && (
  homeStage === "landing" ? (
    <Landing
      onSignUp={() => setHomeStage("email")}
      onLogIn={() => setHomeStage("email")}
    />
  ) : homeStage === "email" ? (
    <EmailVerify
      onReturn={() => setHomeStage("landing")}
      onNext={() => setHomeStage("ready")}
    />
  ) : homeStage === "ready" ? (
    <AccountReady onContinue={() => setHomeStage("figo")} />
  ) : homeStage === "figo" ? (
    <FigoIntro onNext={() => setHomeStage("welcome")} />
  ) : homeStage === "welcome" ? (
    <FigoWelcome onNext={() => setHomeStage("sharing")} />
  ) : (
    <FigoSharing onNext={() => setTab("prototype")} />
  )
)}
          {tab === "prototype" && <Header title="Prototype" />}
          {tab === "profile" && <Header title="Profile" />}
          {tab === "prototype" && <PrototypeScreen images={images} />}
          {tab === "profile" && <ProfileScreen onClear={() => setImages([])} />}

          <TabBar tab={tab} setTab={setTab} />
        </div>
      </div>

      <div className="max-w-[390px] mx-auto text-center text-xs text-gray-500 mt-4 px-4">
        Tip: Add your Figma/Sketch exports on <span className="font-medium">Home</span>, then demo on <span className="font-medium">Prototype</span>. Swipe or tap edges.
      </div>
    </div>
  );
}