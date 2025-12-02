import { Fragment, jsxDEV } from "react/jsx-dev-runtime";
import React, { useEffect, useState, useSyncExternalStore } from "react";
import { createRoot } from "react-dom/client";
import { Player } from "@websim/remotion/player";
import { InfiniteReel } from "./composition.jsx";
import { Creator } from "./components/Creator.jsx";
import { Clapperboard, Film } from "lucide-react";
const room = new WebsimSocket();
function App() {
  const [isCreatorOpen, setCreatorOpen] = useState(false);
  const clips = useSyncExternalStore(
    room.collection("clip").subscribe,
    room.collection("clip").getList
  );
  const sortedClips = [...clips].sort(
    (a, b) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime()
  );
  const CLIP_DURATION_FRAMES = 150;
  const totalDuration = Math.max(1, sortedClips.length * CLIP_DURATION_FRAMES + 90);
  const handleCreateClip = async (data) => {
    try {
      await room.collection("clip").create({
        text: data.text,
        imageUrl: data.imageUrl,
        audioUrl: data.audioUrl
      });
      setCreatorOpen(false);
    } catch (e) {
      console.error("Error creating clip:", e);
      alert("Failed to save clip.");
    }
  };
  return /* @__PURE__ */ jsxDEV(Fragment, { children: [
    /* @__PURE__ */ jsxDEV("div", { className: "player-container", children: [
      /* @__PURE__ */ jsxDEV(
        Player,
        {
          component: InfiniteReel,
          inputProps: { clips: sortedClips },
          durationInFrames: totalDuration,
          fps: 30,
          compositionWidth: 1920,
          compositionHeight: 1080,
          style: { width: "100%", height: "100%" },
          controls: true,
          autoPlay: true,
          loop: true
        },
        void 0,
        false,
        {
          fileName: "<stdin>",
          lineNumber: 51,
          columnNumber: 9
        },
        this
      ),
      /* @__PURE__ */ jsxDEV("div", { className: "overlay-ui", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "meta-info", children: [
          /* @__PURE__ */ jsxDEV("h1", { children: "The Infinite Reel" }, void 0, false, {
            fileName: "<stdin>",
            lineNumber: 66,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("p", { children: [
            sortedClips.length,
            " Scenes \u2022 ",
            sortedClips.length * 5,
            " Seconds"
          ] }, void 0, true, {
            fileName: "<stdin>",
            lineNumber: 67,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "<stdin>",
          lineNumber: 65,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("button", { className: "btn", onClick: () => setCreatorOpen(true), children: [
          /* @__PURE__ */ jsxDEV(Clapperboard, { size: 20 }, void 0, false, {
            fileName: "<stdin>",
            lineNumber: 71,
            columnNumber: 13
          }, this),
          "Add Scene"
        ] }, void 0, true, {
          fileName: "<stdin>",
          lineNumber: 70,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "<stdin>",
        lineNumber: 64,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 50,
      columnNumber: 7
    }, this),
    isCreatorOpen && /* @__PURE__ */ jsxDEV(
      Creator,
      {
        onClose: () => setCreatorOpen(false),
        onCommit: handleCreateClip,
        lastClip: sortedClips.length > 0 ? sortedClips[sortedClips.length - 1] : null
      },
      void 0,
      false,
      {
        fileName: "<stdin>",
        lineNumber: 78,
        columnNumber: 9
      },
      this
    )
  ] }, void 0, true, {
    fileName: "<stdin>",
    lineNumber: 49,
    columnNumber: 5
  }, this);
}
const root = createRoot(document.getElementById("app"));
root.render(/* @__PURE__ */ jsxDEV(App, {}, void 0, false, {
  fileName: "<stdin>",
  lineNumber: 89,
  columnNumber: 13
}));
