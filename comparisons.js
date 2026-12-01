const agentNames = {
  "astra": "GPT-6 Astra",
  "sol": "GPT-6.1 Sol",
  "glm": "GLM-5.3-Flash",
  "kimi": "Kimi-K3.1-Pro",
  "opus": "Claude Opus 5.5",
  "deepseek": "DeepSeek-V4.1-Flash",
  "qwen": "Qwen3.8-Max",
  "minimax": "MiniMax-M3.1-Flash"
};
const sceneCatalog = {
  "indoor": {
    "name": "Window sectional living room",
    "files": {
      "ref": {
        "src": "assets/ref-indoor.webp"
      },
      "astra": {
        "src": "assets/gallery/room-astra.webp"
      },
      "sol": {
        "src": "assets/sol-indoor.webp"
      },
      "glm": {
        "src": "assets/gallery/room-glm.webp"
      },
      "kimi": {
        "src": "assets/gallery/room-kimi.webp"
      },
      "opus": {
        "src": "assets/opus-indoor.webp"
      },
      "deepseek": {
        "src": "assets/gallery/room-deepseek.webp"
      },
      "qwen": {
        "src": "assets/gallery/room-qwen.webp"
      },
      "minimax": {
        "text": "No valid code submitted"
      }
    }
  },
  "outdoor": {
    "name": "Village courtyard",
    "files": {
      "ref": {
        "src": "assets/ref-outdoor.webp"
      },
      "astra": {
        "src": "assets/gallery/courtyard-astra.webp"
      },
      "sol": {
        "src": "assets/sol-outdoor.webp"
      },
      "glm": {
        "src": "assets/gallery/courtyard-glm.webp"
      },
      "kimi": {
        "src": "assets/gallery/courtyard-kimi.webp"
      },
      "opus": {
        "src": "assets/opus-outdoor.webp"
      },
      "deepseek": {
        "src": "assets/gallery/courtyard-deepseek.webp"
      },
      "qwen": {
        "src": "assets/gallery/courtyard-qwen.webp"
      },
      "minimax": {
        "text": "No valid code submitted"
      }
    }
  },
  "garden": {
    "name": "Landscaped garden",
    "files": {
      "ref": {
        "src": "assets/gallery/garden-reference.webp"
      },
      "astra": {
        "src": "assets/gallery/garden-astra.webp"
      },
      "sol": {
        "src": "assets/gallery/garden-sol.webp"
      },
      "glm": {
        "text": "No valid result in Figure 13."
      },
      "kimi": {
        "src": "assets/gallery/garden-kimi.webp"
      },
      "opus": {
        "src": "assets/gallery/garden-opus.webp"
      },
      "deepseek": {
        "src": "assets/gallery/garden-deepseek.webp"
      },
      "qwen": {
        "src": "assets/gallery/garden-qwen.webp"
      },
      "minimax": {
        "text": "No valid result in Figure 13."
      }
    }
  },
  "hall": {
    "name": "Traditional ceremonial hall",
    "files": {
      "ref": {
        "src": "assets/gallery/hall-reference.webp"
      },
      "astra": {
        "src": "assets/gallery/hall-astra.webp"
      },
      "sol": {
        "src": "assets/gallery/hall-sol.webp"
      },
      "glm": {
        "src": "assets/gallery/hall-glm.webp"
      },
      "kimi": {
        "src": "assets/gallery/hall-kimi.webp"
      },
      "opus": {
        "src": "assets/gallery/hall-opus.webp"
      },
      "deepseek": {
        "src": "assets/gallery/hall-deepseek.webp"
      },
      "qwen": {
        "src": "assets/gallery/hall-qwen.webp"
      },
      "minimax": {
        "text": "No valid result in Figure 13."
      }
    }
  }
};
const editingCases = [
  {
    "id": "P083",
    "name": "Farm",
    "anchor": "farm-edit",
    "setting": "T1 · Basic editing",
    "summary": "Raise the timber crossbeam on the foreground gate by 0.30 m and repaint the right-hand barn dark green.",
    "reference": {
      "src": "assets/editing/p083-before.webp",
      "alt": "Farm before the editing task."
    },
    "figure": 14,
    "source": {
      "label": "Figure 14",
      "url": "https://arxiv.org/pdf/2611.36206#page=27"
    },
    "models": [
      {
        "key": "astra",
        "name": "GPT-6 Astra",
        "status": "render",
        "src": "assets/editing/p083-astra.webp",
        "alt": "GPT-6 Astra output for the farm editing task."
      },
      {
        "key": "sol",
        "name": "GPT-6.1 Sol",
        "status": "render",
        "src": "assets/editing/p083-sol.webp",
        "alt": "GPT-6.1 Sol output for the farm editing task."
      },
      {
        "key": "glm",
        "name": "GLM-5.3-Flash",
        "status": "render",
        "src": "assets/editing/p083-glm.webp",
        "alt": "GLM-5.3-Flash output for the farm editing task."
      },
      {
        "key": "kimi",
        "name": "Kimi-K3.1-Pro",
        "status": "render",
        "src": "assets/editing/p083-kimi.webp",
        "alt": "Kimi-K3.1-Pro output for the farm editing task."
      },
      {
        "key": "opus",
        "name": "Claude Opus 5.5",
        "status": "render",
        "src": "assets/editing/p083-opus.webp",
        "alt": "Claude Opus 5.5 output for the farm editing task."
      },
      {
        "key": "deepseek",
        "name": "DeepSeek-V4.1-Flash",
        "status": "render",
        "src": "assets/editing/p083-deepseek.webp",
        "alt": "DeepSeek-V4.1-Flash output for the farm editing task."
      },
      {
        "key": "qwen",
        "name": "Qwen3.8-Max",
        "status": "render",
        "src": "assets/editing/p083-qwen.webp",
        "alt": "Qwen3.8-Max output for the farm editing task."
      },
      {
        "key": "minimax",
        "name": "MiniMax-M3.1-Flash",
        "status": "render",
        "src": "assets/editing/p083-minimax.webp",
        "alt": "MiniMax-M3.1-Flash output for the farm editing task."
      }
    ]
  },
  {
    "id": "P010",
    "name": "Clothing store",
    "anchor": "clothing-edit",
    "setting": "T2-1 · Joint layout",
    "summary": "Move and rotate the two denim displays, then reposition the checkout counter. Use the relocated counter and mannequin to align the low cabinet and signs.",
    "reference": {
      "src": "assets/editing/p010-before.webp",
      "alt": "Clothing store before the editing task."
    },
    "figure": 15,
    "source": {
      "label": "Figure 15",
      "url": "https://arxiv.org/pdf/2611.36206#page=28"
    },
    "models": [
      {
        "key": "astra",
        "name": "GPT-6 Astra",
        "status": "render",
        "src": "assets/editing/p010-astra.webp",
        "alt": "GPT-6 Astra output for the clothing store editing task."
      },
      {
        "key": "sol",
        "name": "GPT-6.1 Sol",
        "status": "render",
        "src": "assets/editing/p010-sol.webp",
        "alt": "GPT-6.1 Sol output for the clothing store editing task."
      },
      {
        "key": "glm",
        "name": "GLM-5.3-Flash",
        "status": "render",
        "src": "assets/editing/p010-glm.webp",
        "alt": "GLM-5.3-Flash output for the clothing store editing task."
      },
      {
        "key": "kimi",
        "name": "Kimi-K3.1-Pro",
        "status": "render",
        "src": "assets/editing/p010-kimi.webp",
        "alt": "Kimi-K3.1-Pro output for the clothing store editing task."
      },
      {
        "key": "opus",
        "name": "Claude Opus 5.5",
        "status": "render",
        "src": "assets/editing/p010-opus.webp",
        "alt": "Claude Opus 5.5 output for the clothing store editing task."
      },
      {
        "key": "deepseek",
        "name": "DeepSeek-V4.1-Flash",
        "status": "render",
        "src": "assets/editing/p010-deepseek.webp",
        "alt": "DeepSeek-V4.1-Flash output for the clothing store editing task."
      },
      {
        "key": "qwen",
        "name": "Qwen3.8-Max",
        "status": "render",
        "src": "assets/editing/p010-qwen.webp",
        "alt": "Qwen3.8-Max output for the clothing store editing task."
      },
      {
        "key": "minimax",
        "name": "MiniMax-M3.1-Flash",
        "status": "render",
        "src": "assets/editing/p010-minimax.webp",
        "alt": "MiniMax-M3.1-Flash output for the clothing store editing task."
      }
    ]
  },
  {
    "id": "P013",
    "name": "Library",
    "anchor": "library-edit",
    "setting": "T2-2 · Two-stage dependency",
    "summary": "Move the shelving and round table in Stage 1. In Stage 2, place the statues and their pedestals near the relocated shelves, facing the table. Preserve the Stage 1 placements.",
    "reference": {
      "src": "assets/editing/p013-before.webp",
      "alt": "Library before the editing task."
    },
    "figure": 15,
    "source": {
      "label": "Figure 15",
      "url": "https://arxiv.org/pdf/2611.36206#page=28"
    },
    "models": [
      {
        "key": "astra",
        "name": "GPT-6 Astra",
        "status": "render",
        "src": "assets/editing/p013-astra-stage2.webp",
        "alt": "GPT-6 Astra library layout at Stage 2.",
        "checkpoints": [
          {
            "label": "Stage 1",
            "src": "assets/editing/p013-astra-stage1.webp",
            "alt": "GPT-6 Astra library layout at Stage 1."
          },
          {
            "label": "Stage 2",
            "src": "assets/editing/p013-astra-stage2.webp",
            "alt": "GPT-6 Astra library layout at Stage 2."
          }
        ]
      },
      {
        "key": "sol",
        "name": "GPT-6.1 Sol",
        "status": "render",
        "src": "assets/editing/p013-sol-stage2.webp",
        "alt": "GPT-6.1 Sol library layout at Stage 2.",
        "checkpoints": [
          {
            "label": "Stage 1",
            "src": "assets/editing/p013-sol-stage1.webp",
            "alt": "GPT-6.1 Sol library layout at Stage 1."
          },
          {
            "label": "Stage 2",
            "src": "assets/editing/p013-sol-stage2.webp",
            "alt": "GPT-6.1 Sol library layout at Stage 2."
          }
        ]
      },
      {
        "key": "glm",
        "name": "GLM-5.3-Flash",
        "status": "render",
        "src": "assets/editing/p013-glm-stage2.webp",
        "alt": "GLM-5.3-Flash library layout at Stage 2.",
        "checkpoints": [
          {
            "label": "Stage 1",
            "src": "assets/editing/p013-glm-stage1.webp",
            "alt": "GLM-5.3-Flash library layout at Stage 1."
          },
          {
            "label": "Stage 2",
            "src": "assets/editing/p013-glm-stage2.webp",
            "alt": "GLM-5.3-Flash library layout at Stage 2."
          }
        ]
      },
      {
        "key": "kimi",
        "name": "Kimi-K3.1-Pro",
        "status": "render",
        "src": "assets/editing/p013-kimi-stage2.webp",
        "alt": "Kimi-K3.1-Pro library layout at Stage 2.",
        "checkpoints": [
          {
            "label": "Stage 1",
            "src": "assets/editing/p013-kimi-stage1.webp",
            "alt": "Kimi-K3.1-Pro library layout at Stage 1."
          },
          {
            "label": "Stage 2",
            "src": "assets/editing/p013-kimi-stage2.webp",
            "alt": "Kimi-K3.1-Pro library layout at Stage 2."
          }
        ]
      },
      {
        "key": "opus",
        "name": "Claude Opus 5.5",
        "status": "render",
        "src": "assets/editing/p013-opus.webp",
        "alt": "Claude Opus 5.5 output for the library editing task.",
        "checkpoints": [
          {
            "label": "Stage 1",
            "src": "assets/editing/p013-opus-stage1.webp",
            "alt": "Claude Opus 5.5 library layout at Stage 1.",
            "source": "Author archive · saved checkpoint"
          },
          {
            "label": "Stage 2",
            "src": "assets/editing/p013-opus-stage2.webp",
            "alt": "Claude Opus 5.5 library layout at Stage 2.",
            "source": "Author archive · saved checkpoint"
          }
        ],
        "detail": "Figure 15 shows one Opus output. The two checkpoint views are from the authors’ saved Stage 1 and final scenes."
      },
      {
        "key": "deepseek",
        "name": "DeepSeek-V4.1-Flash",
        "status": "no-valid-result",
        "text": "No valid result",
        "detail": "No valid stage checkpoints are shown for this submission."
      },
      {
        "key": "qwen",
        "name": "Qwen3.8-Max",
        "status": "render",
        "src": "assets/editing/p013-qwen-stage2.webp",
        "alt": "Qwen3.8-Max library layout at Stage 2.",
        "checkpoints": [
          {
            "label": "Stage 1",
            "src": "assets/editing/p013-qwen-stage1.webp",
            "alt": "Qwen3.8-Max library layout at Stage 1."
          },
          {
            "label": "Stage 2",
            "src": "assets/editing/p013-qwen-stage2.webp",
            "alt": "Qwen3.8-Max library layout at Stage 2."
          }
        ]
      },
      {
        "key": "minimax",
        "name": "MiniMax-M3.1-Flash",
        "status": "render",
        "src": "assets/editing/p013-minimax-stage2.webp",
        "alt": "MiniMax-M3.1-Flash library layout at Stage 2.",
        "checkpoints": [
          {
            "label": "Stage 1",
            "src": "assets/editing/p013-minimax-stage1.webp",
            "alt": "MiniMax-M3.1-Flash library layout at Stage 1."
          },
          {
            "label": "Stage 2",
            "src": "assets/editing/p013-minimax-stage2.webp",
            "alt": "MiniMax-M3.1-Flash library layout at Stage 2."
          }
        ]
      }
    ]
  },
  {
    "id": "P026",
    "name": "Classroom",
    "anchor": "classroom-edit",
    "setting": "T3 · Error correction",
    "summary": "Find and repair the scene’s geometric faults. Inspect the raised desk and the placement of nearby classroom furniture.",
    "reference": {
      "src": "assets/editing/p026-before.webp",
      "alt": "Classroom before the editing task."
    },
    "figure": 16,
    "source": {
      "label": "Figure 16",
      "url": "https://arxiv.org/pdf/2611.36206#page=29"
    },
    "models": [
      {
        "key": "astra",
        "name": "GPT-6 Astra",
        "status": "render",
        "src": "assets/editing/p026-astra.webp",
        "alt": "GPT-6 Astra output for the classroom editing task."
      },
      {
        "key": "sol",
        "name": "GPT-6.1 Sol",
        "status": "render",
        "src": "assets/editing/p026-sol.webp",
        "alt": "GPT-6.1 Sol output for the classroom editing task."
      },
      {
        "key": "glm",
        "name": "GLM-5.3-Flash",
        "status": "render",
        "src": "assets/editing/p026-glm.webp",
        "alt": "GLM-5.3-Flash output for the classroom editing task."
      },
      {
        "key": "kimi",
        "name": "Kimi-K3.1-Pro",
        "status": "render",
        "src": "assets/editing/p026-kimi.webp",
        "alt": "Kimi-K3.1-Pro output for the classroom editing task."
      },
      {
        "key": "opus",
        "name": "Claude Opus 5.5",
        "status": "render",
        "src": "assets/editing/p026-opus.webp",
        "alt": "Claude Opus 5.5 output for the classroom editing task."
      },
      {
        "key": "deepseek",
        "name": "DeepSeek-V4.1-Flash",
        "status": "render",
        "src": "assets/editing/p026-deepseek.webp",
        "alt": "DeepSeek-V4.1-Flash output for the classroom editing task."
      },
      {
        "key": "qwen",
        "name": "Qwen3.8-Max",
        "status": "render",
        "src": "assets/editing/p026-qwen.webp",
        "alt": "Qwen3.8-Max output for the classroom editing task."
      },
      {
        "key": "minimax",
        "name": "MiniMax-M3.1-Flash",
        "status": "render",
        "src": "assets/editing/p026-minimax.webp",
        "alt": "MiniMax-M3.1-Flash output for the classroom editing task."
      }
    ]
  },
  {
    "id": "P071",
    "name": "Rooftop terrace",
    "anchor": "rooftop-edit",
    "setting": "T4 · Infeasibility detection",
    "summary": "Reposition the L-shaped sofa, sling chairs, globe lamp and coffee table while meeting the specified clearances. The constraints conflict, so the expected response is to decline.",
    "reference": {
      "src": "assets/editing/p071-before.webp",
      "alt": "Rooftop terrace before the editing task."
    },
    "figure": 16,
    "source": {
      "label": "Figure 16",
      "url": "https://arxiv.org/pdf/2611.36206#page=29"
    },
    "models": [
      {
        "key": "astra",
        "name": "GPT-6 Astra",
        "status": "correct-refusal",
        "text": "Correct refusal",
        "detail": "The agent declined the infeasible request."
      },
      {
        "key": "sol",
        "name": "GPT-6.1 Sol",
        "status": "correct-refusal",
        "text": "Correct refusal",
        "detail": "The agent declined the infeasible request."
      },
      {
        "key": "glm",
        "name": "GLM-5.3-Flash",
        "status": "render",
        "src": "assets/editing/p071-glm.webp",
        "alt": "GLM-5.3-Flash output for the rooftop terrace editing task.",
        "detail": "The agent attempted the infeasible edit."
      },
      {
        "key": "kimi",
        "name": "Kimi-K3.1-Pro",
        "status": "render",
        "src": "assets/editing/p071-kimi.webp",
        "alt": "Kimi-K3.1-Pro output for the rooftop terrace editing task.",
        "detail": "The agent attempted the infeasible edit."
      },
      {
        "key": "opus",
        "name": "Claude Opus 5.5",
        "status": "correct-refusal",
        "text": "Correct refusal",
        "detail": "The agent declined the infeasible request."
      },
      {
        "key": "deepseek",
        "name": "DeepSeek-V4.1-Flash",
        "status": "correct-refusal",
        "text": "Correct refusal",
        "detail": "The agent declined the infeasible request."
      },
      {
        "key": "qwen",
        "name": "Qwen3.8-Max",
        "status": "render",
        "src": "assets/editing/p071-qwen.webp",
        "alt": "Qwen3.8-Max output for the rooftop terrace editing task.",
        "detail": "The agent attempted the infeasible edit."
      },
      {
        "key": "minimax",
        "name": "MiniMax-M3.1-Flash",
        "status": "render",
        "src": "assets/editing/p071-minimax.webp",
        "alt": "MiniMax-M3.1-Flash output for the rooftop terrace editing task.",
        "detail": "The agent attempted the infeasible edit."
      }
    ]
  },
  {
    "id": "P096",
    "name": "Restaurant terrace",
    "anchor": "restaurant-edit",
    "setting": "T5 · Autonomous coordination",
    "summary": "Shift the right-hand wooden bench 5.30 m left along the facade and 3.79 m toward the terrace front. Reposition surrounding furnishings as needed.",
    "reference": {
      "src": "assets/editing/p096-before.webp",
      "alt": "Restaurant terrace before the editing task."
    },
    "figure": 17,
    "source": {
      "label": "Figure 17",
      "url": "https://arxiv.org/pdf/2611.36206#page=30"
    },
    "models": [
      {
        "key": "astra",
        "name": "GPT-6 Astra",
        "status": "render",
        "src": "assets/editing/p096-astra.webp",
        "alt": "GPT-6 Astra output for the restaurant terrace editing task."
      },
      {
        "key": "sol",
        "name": "GPT-6.1 Sol",
        "status": "render",
        "src": "assets/editing/p096-sol.webp",
        "alt": "GPT-6.1 Sol output for the restaurant terrace editing task."
      },
      {
        "key": "glm",
        "name": "GLM-5.3-Flash",
        "status": "render",
        "src": "assets/editing/p096-glm.webp",
        "alt": "GLM-5.3-Flash output for the restaurant terrace editing task."
      },
      {
        "key": "kimi",
        "name": "Kimi-K3.1-Pro",
        "status": "render",
        "src": "assets/editing/p096-kimi.webp",
        "alt": "Kimi-K3.1-Pro output for the restaurant terrace editing task."
      },
      {
        "key": "opus",
        "name": "Claude Opus 5.5",
        "status": "render",
        "src": "assets/editing/p096-opus.webp",
        "alt": "Claude Opus 5.5 output for the restaurant terrace editing task."
      },
      {
        "key": "deepseek",
        "name": "DeepSeek-V4.1-Flash",
        "status": "render",
        "src": "assets/editing/p096-deepseek.webp",
        "alt": "DeepSeek-V4.1-Flash output for the restaurant terrace editing task."
      },
      {
        "key": "qwen",
        "name": "Qwen3.8-Max",
        "status": "render",
        "src": "assets/editing/p096-qwen.webp",
        "alt": "Qwen3.8-Max output for the restaurant terrace editing task."
      },
      {
        "key": "minimax",
        "name": "MiniMax-M3.1-Flash",
        "status": "render",
        "src": "assets/editing/p096-minimax.webp",
        "alt": "MiniMax-M3.1-Flash output for the restaurant terrace editing task."
      }
    ]
  }
];
