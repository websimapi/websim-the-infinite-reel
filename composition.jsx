import { jsxDEV } from "react/jsx-dev-runtime";
import React from "react";
import { AbsoluteFill, Sequence, Audio, Img, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
const CLIP_FPS = 30;
const DEFAULT_CLIP_DURATION = 5 * CLIP_FPS;
const MovieSegment = ({ segment, isLast }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const scale = interpolate(frame, [0, DEFAULT_CLIP_DURATION], [1, 1.15]);
  return /* @__PURE__ */ jsxDEV(AbsoluteFill, { style: { backgroundColor: "#000" }, children: [
    segment.imageUrl && /* @__PURE__ */ jsxDEV(AbsoluteFill, { style: { transform: `scale(${scale})` }, children: /* @__PURE__ */ jsxDEV(
      Img,
      {
        src: segment.imageUrl,
        style: { width: "100%", height: "100%", objectFit: "cover" }
      },
      void 0,
      false,
      {
        fileName: "<stdin>",
        lineNumber: 22,
        columnNumber: 11
      }
    ) }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 21,
      columnNumber: 9
    }),
    /* @__PURE__ */ jsxDEV(AbsoluteFill, { style: {
      background: "radial-gradient(circle, transparent 60%, rgba(0,0,0,0.8) 100%)"
    } }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 30,
      columnNumber: 7
    }),
    /* @__PURE__ */ jsxDEV(AbsoluteFill, { style: {
      justifyContent: "flex-end",
      alignItems: "center",
      paddingBottom: "80px",
      textAlign: "center",
      width: "100%"
    }, children: [
      /* @__PURE__ */ jsxDEV("div", { style: {
        background: "rgba(0,0,0,0.6)",
        padding: "10px 20px",
        borderRadius: "8px",
        maxWidth: "80%",
        color: "white",
        fontFamily: "serif",
        fontSize: "2rem",
        textShadow: "0 2px 4px rgba(0,0,0,0.5)",
        backdropFilter: "blur(4px)"
      }, children: segment.text }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 42,
        columnNumber: 9
      }),
      /* @__PURE__ */ jsxDEV("div", { style: {
        fontSize: "1rem",
        color: "#aaa",
        marginTop: "10px",
        textTransform: "uppercase",
        letterSpacing: "2px"
      }, children: [
        "Dir. ",
        segment.username || "Anonymous"
      ] }, void 0, true, {
        fileName: "<stdin>",
        lineNumber: 55,
        columnNumber: 9
      })
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 35,
      columnNumber: 7
    }),
    segment.audioUrl && /* @__PURE__ */ jsxDEV(Audio, { src: segment.audioUrl }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 67,
      columnNumber: 9
    })
  ] }, void 0, true, {
    fileName: "<stdin>",
    lineNumber: 19,
    columnNumber: 5
  });
};
const InfiniteReel = ({ clips }) => {
  if (!clips || clips.length === 0) {
    return /* @__PURE__ */ jsxDEV(AbsoluteFill, { style: {
      backgroundColor: "#000",
      justifyContent: "center",
      alignItems: "center",
      color: "white"
    }, children: [
      /* @__PURE__ */ jsxDEV("h1", { children: "The Reel is empty." }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 82,
        columnNumber: 9
      }),
      /* @__PURE__ */ jsxDEV("p", { children: "Be the first to add a scene." }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 83,
        columnNumber: 9
      })
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 76,
      columnNumber: 7
    });
  }
  return /* @__PURE__ */ jsxDEV(TransitionSeries, { children: [
    clips.map((clip, i) => /* @__PURE__ */ jsxDEV(React.Fragment, { children: [
      /* @__PURE__ */ jsxDEV(TransitionSeries.Sequence, { durationInFrames: DEFAULT_CLIP_DURATION, children: /* @__PURE__ */ jsxDEV(MovieSegment, { segment: clip, isLast: i === clips.length - 1 }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 93,
        columnNumber: 17
      }) }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 92,
        columnNumber: 13
      }),
      /* @__PURE__ */ jsxDEV(
        TransitionSeries.Transition,
        {
          presentation: fade(),
          timing: linearTiming({ durationInFrames: 30 })
        },
        void 0,
        false,
        {
          fileName: "<stdin>",
          lineNumber: 95,
          columnNumber: 13
        }
      )
    ] }, clip.id, true, {
      fileName: "<stdin>",
      lineNumber: 91,
      columnNumber: 9
    })),
    /* @__PURE__ */ jsxDEV(TransitionSeries.Sequence, { durationInFrames: 90, children: /* @__PURE__ */ jsxDEV(AbsoluteFill, { style: {
      background: "black",
      justifyContent: "center",
      alignItems: "center",
      color: "white"
    }, children: /* @__PURE__ */ jsxDEV("h1", { children: "TO BE CONTINUED..." }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 110,
      columnNumber: 13
    }) }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 104,
      columnNumber: 9
    }) }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 103,
      columnNumber: 7
    })
  ] }, void 0, true, {
    fileName: "<stdin>",
    lineNumber: 89,
    columnNumber: 5
  });
};
export {
  InfiniteReel
};
