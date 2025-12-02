import { Fragment, jsxDEV } from "react/jsx-dev-runtime";
import React, { useState } from "react";
import { X, Play, Loader2 } from "lucide-react";
async function urlToDataUrl(url) {
  try {
    const response = await fetch(url);
    const blob = await response.blob();
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  } catch (e) {
    console.error("Failed to convert image to data url", e);
    return null;
  }
}
const Creator = ({ onClose, onCommit, lastClip }) => {
  const [prompt, setPrompt] = useState("");
  const [status, setStatus] = useState("idle");
  const [generatedData, setGeneratedData] = useState(null);
  const handleGenerate = async () => {
    if (!prompt) return;
    setStatus("generating");
    try {
      const ttsResult = await window.websim.textToSpeech({
        text: prompt,
        voice: "en-male"
        // Cinematic narrator voice implied
      });
      let imageResult;
      if (lastClip && lastClip.imageUrl) {
        const previousImageData = await urlToDataUrl(lastClip.imageUrl);
        if (previousImageData) {
          imageResult = await window.websim.imageGen({
            prompt: prompt + ", cinematic, movie scene, 8k, detailed",
            image_inputs: [{ url: previousImageData }],
            aspect_ratio: "16:9"
          });
        } else {
          imageResult = await window.websim.imageGen({
            prompt: prompt + ", cinematic, movie scene, 8k, detailed",
            aspect_ratio: "16:9"
          });
        }
      } else {
        imageResult = await window.websim.imageGen({
          prompt: prompt + ", cinematic, movie scene, 8k, detailed",
          aspect_ratio: "16:9"
        });
      }
      setGeneratedData({
        text: prompt,
        imageUrl: imageResult.url,
        audioUrl: ttsResult.url
      });
      setStatus("preview");
    } catch (e) {
      console.error(e);
      alert("Generation failed. Please try again.");
      setStatus("idle");
    }
  };
  const handleCommit = () => {
    if (!generatedData) return;
    setStatus("committing");
    onCommit(generatedData);
  };
  return /* @__PURE__ */ jsxDEV("div", { className: "modal", children: /* @__PURE__ */ jsxDEV("div", { className: "creator-panel", children: [
    /* @__PURE__ */ jsxDEV("div", { className: "creator-header", children: [
      /* @__PURE__ */ jsxDEV("h3", { children: "Add New Scene" }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 89,
        columnNumber: 11
      }),
      /* @__PURE__ */ jsxDEV("button", { className: "btn", style: { background: "transparent", padding: 5 }, onClick: onClose, children: /* @__PURE__ */ jsxDEV(X, { size: 24 }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 91,
        columnNumber: 13
      }) }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 90,
        columnNumber: 11
      })
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 88,
      columnNumber: 9
    }),
    status === "idle" && /* @__PURE__ */ jsxDEV(Fragment, { children: [
      lastClip && /* @__PURE__ */ jsxDEV("div", { style: { fontSize: "0.8rem", color: "#666" }, children: [
        'Continuing from: "',
        lastClip.text,
        '"'
      ] }, void 0, true, {
        fileName: "<stdin>",
        lineNumber: 98,
        columnNumber: 21
      }),
      /* @__PURE__ */ jsxDEV("div", { className: "input-group", children: [
        /* @__PURE__ */ jsxDEV("label", { children: "Narration / Scene Description" }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 103,
          columnNumber: 21
        }),
        /* @__PURE__ */ jsxDEV(
          "textarea",
          {
            value: prompt,
            onChange: (e) => setPrompt(e.target.value),
            placeholder: "Describe what happens next...",
            maxLength: 150
          },
          void 0,
          false,
          {
            fileName: "<stdin>",
            lineNumber: 104,
            columnNumber: 21
          }
        )
      ] }, void 0, true, {
        fileName: "<stdin>",
        lineNumber: 102,
        columnNumber: 17
      }),
      /* @__PURE__ */ jsxDEV("button", { className: "btn", onClick: handleGenerate, disabled: !prompt, children: "Generate Assets" }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 111,
        columnNumber: 17
      })
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 96,
      columnNumber: 13
    }),
    status === "generating" && /* @__PURE__ */ jsxDEV("div", { className: "preview-area", children: /* @__PURE__ */ jsxDEV("div", { style: { textAlign: "center" }, children: [
      /* @__PURE__ */ jsxDEV("div", { className: "loading-spinner", style: { margin: "0 auto 10px" } }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 120,
        columnNumber: 21
      }),
      /* @__PURE__ */ jsxDEV("p", { children: "Directing AI Scene..." }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 121,
        columnNumber: 21
      })
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 119,
      columnNumber: 17
    }) }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 118,
      columnNumber: 13
    }),
    status === "preview" && generatedData && /* @__PURE__ */ jsxDEV(Fragment, { children: [
      /* @__PURE__ */ jsxDEV("div", { className: "preview-area", children: [
        /* @__PURE__ */ jsxDEV("img", { src: generatedData.imageUrl, alt: "Preview" }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 129,
          columnNumber: 21
        }),
        /* @__PURE__ */ jsxDEV("audio", { src: generatedData.audioUrl, controls: true, style: { position: "absolute", bottom: 10, width: "90%" } }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 130,
          columnNumber: 21
        })
      ] }, void 0, true, {
        fileName: "<stdin>",
        lineNumber: 128,
        columnNumber: 17
      }),
      /* @__PURE__ */ jsxDEV("p", { style: { fontStyle: "italic", fontSize: "0.9rem", color: "#aaa" }, children: [
        '"',
        generatedData.text,
        '"'
      ] }, void 0, true, {
        fileName: "<stdin>",
        lineNumber: 132,
        columnNumber: 17
      }),
      /* @__PURE__ */ jsxDEV("div", { style: { display: "flex", gap: 10 }, children: [
        /* @__PURE__ */ jsxDEV("button", { className: "btn", style: { flex: 1, background: "#333" }, onClick: () => setStatus("idle"), children: "Discard" }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 134,
          columnNumber: 21
        }),
        /* @__PURE__ */ jsxDEV("button", { className: "btn", style: { flex: 1 }, onClick: handleCommit, children: "Add to Movie" }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 137,
          columnNumber: 21
        })
      ] }, void 0, true, {
        fileName: "<stdin>",
        lineNumber: 133,
        columnNumber: 17
      })
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 127,
      columnNumber: 13
    }),
    status === "committing" && /* @__PURE__ */ jsxDEV("div", { className: "preview-area", children: /* @__PURE__ */ jsxDEV("div", { style: { textAlign: "center" }, children: [
      /* @__PURE__ */ jsxDEV("div", { className: "loading-spinner", style: { margin: "0 auto 10px" } }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 147,
        columnNumber: 21
      }),
      /* @__PURE__ */ jsxDEV("p", { children: "Splicing into reel..." }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 148,
        columnNumber: 21
      })
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 146,
      columnNumber: 17
    }) }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 145,
      columnNumber: 14
    })
  ] }, void 0, true, {
    fileName: "<stdin>",
    lineNumber: 87,
    columnNumber: 7
  }) }, void 0, false, {
    fileName: "<stdin>",
    lineNumber: 86,
    columnNumber: 5
  });
};
export {
  Creator
};
