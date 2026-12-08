"use strict";

(() => {
  const audioModes = ["文本转语音", "参考生成音频", "语音克隆"];
  const videoModes = ["参考生视频", "文本/图像生视频", "关键帧到视频", "Pollo Cinema", ...audioModes, "AI 数字人"];
  const modeNames = {
    video: videoModes,
    image: ["文本/图像生图像"],
    audio: audioModes
  };
  const kindForType = type => audioModes.includes(type) ? "audio" : type === modeNames.image[0] ? "image" : "video";
  const modeIcons = ["pol-reference-to-video", "pol-img-to-video", "pol-frames-to-video", "logo-pollo-ai-color",
    "pol-api-voice", "pol-sound", "pol-voice-clone", "pol-classification-character-voiceover"];
  const modelGroups = {
    video: [
      ["Pollo AI", ["Pollo 3.0", "Pollo 2.5", "Pollo 2.0", "Pollo 1.6"], "逼真的动态效果和完美的视觉一致性"],
      ["Pollo Recast", ["Pollo Recast"]],
      ["Seedance", ["Seedance 2.5", "Seedance 2.5 Flash", "Seedance 2.5 Draft", "Seedance 2.0", "Seedance 2.0 Fast", "Seedance 1.5 Pro", "Seedance 1.0"], "支持 30 秒原生片段和 50 个参考资料"],
      ["Google", ["Veo 3.1", "Veo 3.1 Fast", "Veo 3", "Veo 2"], "时长不超过 15 秒的电影级视频，画面流畅，音效自然，对话逼真。"],
      ["Wan AI", ["Wan 3.0", "Wan 3.0 Prime", "Wan 2.7", "Wan 2.6", "Wan 2.5"], "更长的视频，包含丰富的参考资料和音频同步功能"],
      ["Kling AI", ["Kling 4.0", "Kling 3.0", "Kling 3.0 Omni", "Kling 2.6", "Kling 2.5 Turbo", "Kling 2.1"], "逼真的物理效果和高端电影级画质"],
      ["Hailuo AI", ["MiniMax H3", "MiniMax H3 Max", "Hailuo 2.3", "Hailuo 2.3 Fast"], "原生音频，支持 2K输出"],
      ["Vidu AI", ["Vidu Q4", "Vidu Q3", "Vidu Q2"], "视频参考，最多可包含 12 张图片和 3 个语音参考"],
      ["Pixverse", ["Pixverse V5.6"]],
      ["Pollo Cinema", ["Pollo Cinema 1.0"]],
      ["Sand AI", ["MAGI-2"]],
      ["HappyHorse", ["HappyHorse 1.0"], "通过多模态合成实现精确的视频控制"]
    ],
    image: [
      ["Pollo AI", ["Pollo Image 2.0", "Pollo Image 1.6", "Pollo Image 1.5", "Pollo Image 1.0"], "支持生成逼真写实、精准匹配提示词的图片"],
      ["Nano Banana", ["Nano Banana 2.1", "Nano Banana 2", "Nano Banana Pro", "Nano Banana"], "超高角色一致性"],
      ["OpenAI", ["GPT Image 2.6", "GPT Image 2.5", "GPT Image 2", "GPT Image 1.5", "GPT Image 1"], "近乎完美的文本和极高的精度"],
      ["Seedream", ["Seedream 5.5", "Seedream 5.0 Pro", "Seedream 5.0 Flash", "Seedream 5.0 Lite", "Seedream 4.5", "Seedream 4.0"], "快速、经济高效且由高精度编辑技术驱动"],
      ["Midjourney", ["Midjourney V8.2", "Midjourney V8", "Midjourney V7"], "灵活、细致且生动的图像生成"],
      ["Wan AI", ["Wan 2.7 Image", "Wan 2.6 Image"], "清晰的2K文本转图像和图像编辑"],
      ["Flux AI", ["FLUX.2 Pro", "FLUX.2 Max", "FLUX.2 Flex", "FLUX.1 Kontext Pro", "FLUX"], "无与伦比的角色、文本和纹理一致性"],
      ["Kling AI", ["Kling Image 4.0", "Kling Long Image 4.0", "Kling Image 3.0", "Kling Image 2.1"], "Kling Image 4.0：最高支持 8K输出，并可进行多图像和对象参考。"],
      ["Ideogram", ["Ideogram v2 Turbo"]],
      ["MiniMax", ["MiniMax H3 Image", "MiniMax H3 Image Highspeed"], "Minimax H3图像生成和多图像编辑"],
      ["Pollo Cinema", ["Pollo Cinema 1.0"]],
      ["xAI", ["Grok Image", "Grok Imagine"], "角色形象始终如一，视觉效果大胆而富有风格。"],
      ["Recraft", ["Recraft v3"]],
      ["Stable Diffusion", ["Stable Diffusion 3"]]
    ],
    agent: [
      ["Auto", ["Auto"]],
      ["Anthropic", ["Claude Fable 5.2", "Claude Opus 5.5", "Claude Sonnet 5.5", "Claude Sonnet 4.6"]],
      ["OpenAI", ["GPT-6.2 Astra", "GPT-6 Astra"]],
      ["Google", ["Gemini 4 Argon"]],
      ["DeepSeek", ["DeepSeek V4", "DeepSeek V4.1 Flash"]]
    ],
    audio: [
      ["Seedance", ["Seed Audio 1.5", "Seed Audio 1.0"]],
      ["ElevenLabs", ["Eleven v4", "Eleven v4 Turbo", "Eleven v3"]],
      ["MiniMax", ["Speech 2.8 HD"]]
    ]
  };
  const featured = {
    video: ["MAGI-2", "Seedance 2.5", "Seedance 2.5 Flash", "Seedance 2.5 Draft", "Pollo Recast", "Kling 4.0", "MiniMax H3", "MiniMax H3 Max"],
    image: ["Seedream 5.5", "Kling Image 4.0", "Kling Long Image 4.0", "GPT Image 2.6", "GPT Image 2.5", "Seedream 5.0 Pro", "Seedream 5.0 Flash", "MiniMax H3 Image Highspeed"]
  };
  const agentOrder = ["Auto", "Claude Fable 5.2", "Claude Opus 5.5", "GPT-6.2 Astra", "GPT-6 Astra", "Claude Sonnet 5.5", "Claude Sonnet 4.6", "Gemini 4 Argon", "DeepSeek V4", "DeepSeek V4.1 Flash"];
  const details = {
    video: {
      "MAGI-2": ["40% 折扣", "1080p", "4-30s", 24, 40],
      "Seedance 2.5": ["40% 折扣", "4K", "4-30s", 19, 33],
      "Seedance 2.5 Flash": ["40% 折扣", "720p", "4-30s", 13, 22],
      "Seedance 2.5 Draft": ["", "480p", "4-30s", 34],
      "Pollo Recast": ["40% 折扣", "1080p"],
      "Kling 4.0": ["", "4K", "3-30s", 18],
      "MiniMax H3": ["无限免费", "2K", "4-15s", 10, 20],
      "MiniMax H3 Max": ["", "1080p", "5-15s", 10],
      "Pixverse V5.6": ["", "1080p", "5-8s", 10],
      "Pollo Cinema 1.0": ["40% 折扣", "4K", "4-30s", 13, 23]
    },
    image: {
      "Seedream 5.5": ["Multiple Edits", "4K", "", 2],
      "Kling Image 4.0": ["", "8K", "", 5],
      "Kling Long Image 4.0": ["", "2K", "", 18],
      "GPT Image 2.6": ["", "4K", "", 1],
      "GPT Image 2.5": ["无限免费", "4K", "", 1],
      "Seedream 5.0 Pro": ["40% 折扣", "2K", "", 2, 4],
      "Seedream 5.0 Flash": ["", "2K", "", 1],
      "MiniMax H3 Image Highspeed": ["", "4K", "", 3],
      "Ideogram v2 Turbo": ["", "", "", 15],
      "Pollo Cinema 1.0": ["40% 折扣", "4K", "", 10],
      "Recraft v3": ["", "", "", 12],
      "Stable Diffusion 3": ["", "", "", 10]
    },
    agent: {
      "Auto": ["免费版"],
      "Claude Fable 5.2": ["最新", "Ultra"],
      "Claude Opus 5.5": ["", "Ultra"],
      "GPT-6.2 Astra": ["最新", "Ultra"],
      "GPT-6 Astra": ["", "Ultra"],
      "Claude Sonnet 5.5": ["", "Pro"],
      "Claude Sonnet 4.6": ["", "Pro"],
      "Gemini 4 Argon": ["", "Pro"],
      "DeepSeek V4": ["", "Pro"]
    }
  };
  const providerIcons = {
    "Pollo AI": ["◈", "#f85c1d"], "Pollo Recast": ["◈", "#f85c1d"], "Pollo Cinema": ["◈", "#f85c1d"],
    Seedance: ["◫", "#36b7b1"], "Kling AI": ["◒", "#a6d65c"], "Wan AI": ["W", "#9561f6"],
    MiniMax: ["◉", "#f398aa"], "Hailuo AI": ["◉", "#f398aa"], "Sand AI": ["M", "#ab8cf0"],
    Google: ["G", "#80a9ff"], "Nano Banana": ["G", "#80a9ff"], OpenAI: ["✺", "#b2c7bb"], xAI: ["𝕏", "#eaeaea"],
    "Vidu AI": ["V", "#c86bfd"], Pixverse: ["P", "#8884ff"], HappyHorse: ["H", "#dda166"],
    Seedream: ["◫", "#7c96fc"], Midjourney: ["◬", "#ecddd0"], "Flux AI": ["F", "#a9cdc0"], Ideogram: ["i", "#eaeaea"],
    Recraft: ["R", "#fc7979"], "Stable Diffusion": ["S", "#8a92df"], Auto: ["◈", "#f58b5e"], Anthropic: ["✳", "#ed9c7e"],
    DeepSeek: ["D", "#91a6ff"], ByteDance: ["◫", "#3f91ef"], ElevenLabs: ["Ⅱ", "#eee"]
  };
  // Public chooser records from the saved reference pages. Only labels, advertised caps, and presentation metadata are retained.
  const catalogBrands = {
    Ref: {
      "Pollo Cinema 1.0": ["Pollo Cinema 1.0"],
      "Pollo AI": ["Pollo 3.0", "Pollo 2.0"],
      "Seedance": ["Seedance 2.5", "Seedance 2.5 Flash", "Seedance 2.5 Draft", "Seedance 2.0", "Seedance 2.0 Fast", "Seedance 2.0 Mini"],
      "Sand AI": ["MAGI-2"],
      "Wan AI": ["Wan 3.0", "Wan 3.0 Prime", "Wan 2.6"],
      "Hailuo AI": ["MiniMax H3", "MiniMax H3 Highspeed", "MiniMax H3 Max", "MiniMax H3 Lite", "MiniMax H3 Fast"],
      "Kling AI": ["Kling 4.0", "Kling 4.0 Flash", "Kling V3 Omni", "Kling O1"],
      "Google": ["Gemini Omni 1.2 Flash Draft", "Gemini Omni 1.2 Flash", "Gemini Omni Flash", "Veo 3.1"],
      "Vidu AI": ["Vidu Q4 Preview", "Vidu Q3", "Vidu Q3 Mix", "Vidu Q2 Pro", "Vidu Q2"],
      "HappyHorse": ["HappyHorse 1.1", "HappyHorse 1.0"],
      "Pixverse AI": ["Pixverse V5.6"],
      "Pollo Recast": ["Pollo Recast"],
    },
    Combined: {
      "Pollo Cinema 1.0": ["Pollo Cinema 1.0"],
      "Pollo AI": ["Pollo 2.5", "Pollo 2.0", "Pollo 3.0", "Pollo 1.6", "Pollo 1.5"],
      "Vidu AI": ["Vidu Q4 Preview", "Vidu Q3 Pro", "Vidu Q3 Turbo", "Vidu Q2", "Vidu Q2 Turbo", "Vidu Q2 Pro", "Vidu Q1", "Vidu 2.0"],
      "Seedance": ["Seedance 2.5", "Seedance 2.5 Flash", "Seedance 2.5 Draft", "Seedance 2.0", "Seedance 2.0 Mini", "Seedance 2.0 Fast", "Seedance 1.0 Pro Fast", "Seedance 1.0 Pro"],
      "Hailuo AI": ["MiniMax H3", "MiniMax H3 Highspeed", "MiniMax H3 Max", "MiniMax H3 Lite", "MiniMax H3 Fast", "MiniMax H3 Max Turbo", "Hailuo 2.3 Fast", "Hailuo 2.3", "Hailuo 02", "Hailuo", "Hailuo Live2D"],
      "Google": ["Gemini Omni 1.2 Flash Draft", "Gemini Omni 1.2 Flash", "Gemini Omni Flash", "Veo 3.1", "Veo 3.1 Lite", "Veo 3.1 Fast"],
      "Sand AI": ["MAGI-2"],
      "Wan AI": ["Wan 3.0", "Wan 3.0 Prime", "Wan 2.7", "Wan 2.7 Lora", "Wan 2.6", "Wan 2.5", "Wan 2.6 Flash", "Wan 2.2 Plus", "Wan 2.2 Flash", "Wan 2.1"],
      "Kling AI": ["Kling 4.0", "Kling 4.0 Flash", "Kling 3.0", "Kling 3.0 Turbo", "Kling V3 Omni", "Kling 2.6", "Kling 2.5 Turbo", "Kling O1"],
      "HappyHorse": ["HappyHorse 1.1", "HappyHorse 1.0"],
      "Flux AI": ["Flux 3"],
      "xAI": ["Grok Imagine Video 1.5", "Grok Imagine"],
      "Pixverse AI": ["Pixverse V6", "Pixverse V5.5", "Pixverse V5", "Pixverse V4.5", "Pixverse V4", "Pixverse V3.5"],
      "Runway": ["Runway Gen-4 Turbo"],
      "Midjourney": ["Midjourney"],
      "Pollo Recast": ["Pollo Recast"],
    },
    Image: {
      "Pollo AI": ["Pollo 2.5", "Pollo 2.0", "Pollo 3.0", "Pollo 1.6", "Pollo 1.5"],
      "Vidu AI": ["Vidu Q4 Preview", "Vidu Q3 Pro", "Vidu Q3 Turbo", "Vidu Q2 Turbo", "Vidu Q2 Pro", "Vidu Q1", "Vidu 2.0"],
      "Google": ["Gemini Omni 1.2 Flash Draft", "Gemini Omni 1.2 Flash", "Gemini Omni Flash", "Veo 3.1", "Veo 3.1 Fast", "Veo 3.1 Lite"],
      "Seedance": ["Seedance 2.5", "Seedance 2.5 Flash", "Seedance 2.5 Draft", "Seedance 2.0", "Seedance 2.0 Mini", "Seedance 2.0 Fast", "Seedance 1.0 Pro Fast", "Seedance 1.0 Pro"],
      "Sand AI": ["MAGI-2"],
      "Hailuo AI": ["MiniMax H3", "MiniMax H3 Highspeed", "MiniMax H3 Max", "MiniMax H3 Lite", "MiniMax H3 Fast", "MiniMax H3 Max Turbo", "Hailuo 2.3 Fast", "Hailuo 2.3", "Hailuo 02", "Hailuo", "Hailuo Live2D"],
      "Wan AI": ["Wan 3.0", "Wan 3.0 Prime", "Wan 2.7", "Wan 2.7 Lora", "Wan 2.6", "Wan 2.6 Flash", "Wan 2.5", "Wan 2.2 Flash", "Wan 2.2 Plus", "Wan 2.1"],
      "Kling AI": ["Kling 4.0", "Kling 4.0 Flash", "Kling 3.0", "Kling 3.0 Turbo", "Kling V3 Omni", "Kling 2.6", "Kling O1", "Kling 2.5 Turbo"],
      "HappyHorse": ["HappyHorse 1.1", "HappyHorse 1.0"],
      "Flux AI": ["Flux 3"],
      "xAI": ["Grok Imagine Video 1.5"],
      "Pixverse AI": ["Pixverse V6", "Pixverse V5.5", "Pixverse V5", "Pixverse V4.5", "Pixverse V4", "Pixverse V3.5"],
      "Runway": ["Runway Gen-4 Turbo"],
      "Midjourney": ["Midjourney"],
      "Pollo Recast": ["Pollo Recast"],
    },
    Still: {
      "MiniMax": ["MiniMax H3 Image", "MiniMax H3 Image Highspeed"],
      "Pollo Cinema 1.0": ["Pollo Cinema 1.0"],
      "Pollo AI": ["Pollo Image 2.0", "Pollo Image 1.6"],
      "OpenAI": ["GPT Image 2.6", "GPT Image 2.5", "GPT Image 2"],
      "Seedream": ["Seedream 5.5", "Seedream 5.0 Pro", "Seedream 5.0 Lite", "Seedream 5.0 Flash", "Seedream 4.5", "Seedream 4.0"],
      "Nano Banana": ["Nano Banana 2.1", "Nano Banana 2 Lite", "Nano Banana 2", "Nano Banana Pro"],
      "Midjourney": ["Midjourney V8.2", "Midjourney V8.1", "Midjourney v7"],
      "Wan AI": ["Qwen Image 3.0", "Qwen Image 3.0 Pro", "Wan 2.7", "Wan 2.2 Flash", "Wan 2.2 Plus", "Wan 2.5", "Wan 2.1"],
      "Flux AI": ["Flux 3 Image", "Flux 2 Max", "Flux Dev", "Flux Dev Lora", "Flux Kontext Pro", "Flux Kontext Max", "Flux Schnell", "Flux 1.1 Pro", "Flux 1.1 Pro Ultra"],
      "Kling AI": ["Kling Image 4.0", "Kling Long Image 4.0", "Kling 3.0", "Kling V3 Omni", "Kling O1 Image", "Kling O1"],
      "xAI": ["Grok Imagine", "Grok Imagine Image 2.0"],
      "Recraft": ["Recraft v3"],
      "Ideogram": ["Ideogram v2 Turbo"],
      "Stable Diffusion": ["Stable Diffusion 3"],
    },
    TextToSpeech: {
      "Seedance": ["Seed Audio 1.5", "Seed Audio 1.0"],
      "ElevenLabs": ["Eleven v4", "Eleven v4 Turbo", "Eleven v3"],
      "Minimax": ["Speech 2.8 HD"],
    },
  };
  const catalogDetails = {
    Ref: {
      "Pollo Cinema 1.0": {"resolution": "4K", "duration": [4, 30], "credits": [23, 13], "mark": "40% 折扣"},
      "Pollo 3.0": {"resolution": "4K", "duration": [4, 15], "credits": [8]},
      "Seedance 2.5": {"resolution": "4K", "duration": [4, 30], "credits": [33, 19], "mark": "40% 折扣"},
      "MAGI-2": {"resolution": "1080p", "duration": [4, 30], "credits": [40, 24], "mark": "40% 折扣"},
      "Seedance 2.5 Flash": {"resolution": "720p", "duration": [4, 30], "credits": [22, 13], "mark": "40% 折扣"},
      "Seedance 2.5 Draft": {"resolution": "480p", "duration": [4, 30], "credits": [34]},
      "Wan 3.0": {"resolution": "1080p", "duration": [2, 30], "credits": [6]},
      "Wan 3.0 Prime": {"resolution": "1080p", "duration": [2, 30], "credits": [10]},
      "MiniMax H3": {"resolution": "2K", "duration": [4, 15], "credits": [20, 10], "mark": "50% 折扣"},
      "MiniMax H3 Highspeed": {"resolution": "768p", "duration": [4, 15], "credits": [12]},
      "MiniMax H3 Max": {"resolution": "1080p", "duration": [5, 15], "credits": [10]},
      "Kling 4.0": {"resolution": "4K", "duration": [3, 30], "credits": [18]},
      "Kling 4.0 Flash": {"resolution": "720p", "duration": [3, 20], "credits": [17]},
      "Seedance 2.0": {"resolution": "4K", "duration": [4, 15], "credits": [23, 13], "mark": "40% 折扣"},
      "Seedance 2.0 Fast": {"resolution": "720p", "duration": [4, 15], "credits": [18, 10], "mark": "40% 折扣"},
      "Seedance 2.0 Mini": {"resolution": "720p", "duration": [4, 15], "credits": [12, 7], "mark": "40% 折扣"},
      "Gemini Omni 1.2 Flash Draft": {"resolution": "720p", "duration": [3, 15], "credits": [6]},
      "Gemini Omni 1.2 Flash": {"resolution": "4K", "duration": [3, 15], "credits": [6]},
      "Gemini Omni Flash": {"duration": [3, 10], "credits": [40]},
      "Vidu Q4 Preview": {"resolution": "4K", "duration": [3, 16], "credits": [6]},
      "Pollo 2.0": {"resolution": "1080p", "duration": [1, 8], "credits": [5]},
      "MiniMax H3 Lite": {"resolution": "768p", "duration": [4, 15], "credits": [8]},
      "Vidu Q3": {"resolution": "1080p", "duration": [3, 16], "credits": [9]},
      "Vidu Q3 Mix": {"resolution": "1080p", "duration": [1, 16], "credits": [4]},
      "Kling V3 Omni": {"resolution": "4K", "duration": [3, 15], "credits": [18, 10], "mark": "40% 折扣"},
      "Veo 3.1": {"duration": [8, 8], "credits": [120, 48], "mark": "60% 折扣"},
      "HappyHorse 1.1": {"resolution": "1080p", "duration": [3, 15], "credits": [24, 14], "mark": "40% 折扣"},
      "MiniMax H3 Fast": {"resolution": "480p", "duration": [5, 15], "credits": [15]},
      "HappyHorse 1.0": {"resolution": "1080p", "duration": [3, 15], "credits": [18]},
      "Wan 2.6": {"resolution": "1080p", "duration": [5, 10], "credits": [36, 21], "mark": "40% 折扣"},
      "Vidu Q2 Pro": {"resolution": "1080p", "duration": [1, 8], "credits": [4]},
      "Vidu Q2": {"resolution": "1080p", "duration": [1, 8], "credits": [5]},
      "Kling O1": {"duration": [3, 10], "credits": [24]},
      "Pixverse V5.6": {"resolution": "1080p", "duration": [5, 8], "credits": [10]},
      "Pollo Recast": {"resolution": "1080p", "mark": "40% 折扣"},
    },
    Combined: {
      "Pollo Cinema 1.0": {"resolution": "4K", "duration": [4, 30], "credits": [56, 33], "mark": "40% 折扣"},
      "Pollo 2.5": {"resolution": "1080p", "duration": [4, 15], "credits": [4]},
      "Vidu Q4 Preview": {"resolution": "4K", "duration": [3, 16], "credits": [6]},
      "Pollo 2.0": {"resolution": "1080p", "duration": [5, 10], "credits": [4]},
      "Seedance 2.5": {"resolution": "4K", "duration": [4, 30], "credits": [56, 33], "mark": "40% 折扣"},
      "Seedance 2.5 Flash": {"resolution": "720p", "duration": [4, 30], "credits": [36, 21], "mark": "40% 折扣"},
      "Seedance 2.5 Draft": {"resolution": "480p", "duration": [4, 30], "credits": [36]},
      "MiniMax H3": {"resolution": "2K", "duration": [4, 15], "credits": [20, 10], "mark": "50% 折扣"},
      "MiniMax H3 Highspeed": {"resolution": "768p", "duration": [4, 15], "credits": [12]},
      "Gemini Omni 1.2 Flash Draft": {"resolution": "720p", "duration": [3, 15], "credits": [6]},
      "MAGI-2": {"resolution": "1080p", "duration": [4, 30], "credits": [40, 24], "mark": "40% 折扣"},
      "Wan 3.0": {"resolution": "1080p", "duration": [2, 30], "credits": [6]},
      "Wan 3.0 Prime": {"resolution": "1080p", "duration": [2, 30], "credits": [10]},
      "Kling 4.0": {"resolution": "4K", "duration": [3, 30], "credits": [30]},
      "Kling 4.0 Flash": {"resolution": "720p", "duration": [3, 20], "credits": [26]},
      "Seedance 2.0": {"resolution": "4K", "duration": [4, 15], "credits": [40, 24], "mark": "40% 折扣"},
      "Seedance 2.0 Mini": {"resolution": "720p", "duration": [4, 15], "credits": [20, 12], "mark": "40% 折扣"},
      "Wan 2.7": {"resolution": "1080p", "duration": [2, 15], "credits": [8, 4], "mark": "40% 折扣"},
      "Wan 2.7 Lora": {"resolution": "1080p", "duration": [2, 15], "credits": [24, 14], "mark": "40% 折扣"},
      "HappyHorse 1.1": {"resolution": "1080p", "duration": [3, 15], "credits": [24, 14], "mark": "40% 折扣"},
      "Gemini Omni 1.2 Flash": {"resolution": "4K", "duration": [3, 15], "credits": [6]},
      "Flux 3": {"resolution": "1080p", "duration": [5, 20], "credits": [120, 60], "mark": "50% 折扣"},
      "HappyHorse 1.0": {"resolution": "1080p", "duration": [3, 15], "credits": [18]},
      "Seedance 2.0 Fast": {"resolution": "720p", "duration": [4, 15], "credits": [24, 14], "mark": "40% 折扣"},
      "Gemini Omni Flash": {"duration": [3, 10], "credits": [40]},
      "Vidu Q3 Pro": {"resolution": "2K", "duration": [1, 16], "credits": [2]},
      "Wan 2.6": {"resolution": "1080p", "duration": [2, 15], "credits": [10, 6], "mark": "40% 折扣"},
      "Wan 2.5": {"resolution": "1080p", "duration": [5, 10], "credits": [12]},
      "Kling 3.0": {"resolution": "4K", "duration": [3, 15], "credits": [6, 3], "mark": "40% 折扣"},
      "Grok Imagine Video 1.5": {"resolution": "1080p", "duration": [1, 15], "credits": [11]},
      "Vidu Q3 Turbo": {"resolution": "2K", "duration": [1, 16], "credits": [1]},
      "Wan 2.6 Flash": {"resolution": "1080p", "duration": [2, 15], "credits": [1, 0], "mark": "40% 折扣"},
      "Veo 3.1": {"resolution": "4K", "duration": [4, 8], "credits": [60, 24], "mark": "60% 折扣"},
      "Seedance 1.0 Pro Fast": {"resolution": "1080p", "duration": [2, 12], "credits": [1]},
      "Veo 3.1 Lite": {"resolution": "1080p", "duration": [4, 8], "credits": [20, 8], "mark": "60% 折扣"},
      "Veo 3.1 Fast": {"resolution": "4K", "duration": [4, 8], "credits": [30, 12], "mark": "60% 折扣"},
      "Grok Imagine": {"resolution": "720p", "duration": [1, 15], "credits": [5]},
      "Pollo 3.0": {"resolution": "4K", "duration": [4, 15], "credits": [8]},
      "Kling 3.0 Turbo": {"resolution": "1080p", "duration": [3, 15], "credits": [30]},
      "Kling V3 Omni": {"resolution": "4K", "duration": [3, 15], "credits": [18, 10], "mark": "40% 折扣"},
      "MiniMax H3 Max": {"resolution": "1080p", "duration": [5, 15], "credits": [10]},
      "Pollo 1.6": {"resolution": "1080p", "duration": [5, 10], "credits": [5]},
      "Kling 2.6": {"duration": [5, 10], "credits": [24]},
      "Wan 2.2 Plus": {"resolution": "1080p", "duration": [5, 5], "credits": [5]},
      "MiniMax H3 Lite": {"resolution": "768p", "duration": [4, 15], "credits": [8]},
      "MiniMax H3 Fast": {"resolution": "480p", "duration": [5, 15], "credits": [15]},
      "MiniMax H3 Max Turbo": {"resolution": "768p", "duration": [5, 15], "credits": [10]},
      "Seedance 1.0 Pro": {"resolution": "1080p", "duration": [5, 10], "credits": [15]},
      "Pixverse V6": {"resolution": "1080p", "duration": [1, 15], "credits": [1]},
      "Pixverse V5.5": {"resolution": "1080p", "duration": [5, 10], "credits": [10]},
      "Kling 2.5 Turbo": {"duration": [5, 10], "credits": [30]},
      "Pixverse V5": {"resolution": "1080p", "duration": [5, 8], "credits": [5]},
      "Hailuo 2.3 Fast": {"resolution": "1080p", "duration": [6, 10], "credits": [12]},
      "Vidu Q2": {"resolution": "1080p", "duration": [1, 8], "credits": [1]},
      "Kling O1": {"duration": [3, 10], "credits": [24]},
      "Vidu Q2 Turbo": {"resolution": "1080p", "duration": [1, 8], "credits": [1]},
      "Vidu Q2 Pro": {"resolution": "1080p", "duration": [1, 8], "credits": [4]},
      "Hailuo 2.3": {"resolution": "1080p", "duration": [6, 10], "credits": [20]},
      "Hailuo 02": {"resolution": "1080p", "duration": [6, 10], "credits": [20]},
      "Wan 2.2 Flash": {"resolution": "1080p", "duration": [5, 5], "credits": [4]},
      "Vidu Q1": {"resolution": "1080p", "duration": [5, 5], "credits": [25]},
      "Runway Gen-4 Turbo": {"resolution": "720p", "duration": [5, 10], "credits": [40]},
      "Midjourney": {"credits": [60]},
      "Pixverse V4.5": {"resolution": "1080p", "duration": [5, 8], "credits": [10]},
      "Pixverse V4": {"resolution": "1080p", "duration": [5, 8], "credits": [10]},
      "Pixverse V3.5": {"resolution": "1080p", "duration": [5, 8], "credits": [10]},
      "Vidu 2.0": {"resolution": "1080p", "duration": [4, 8], "credits": [10]},
      "Hailuo": {"credits": [35]},
      "Wan 2.1": {"resolution": "720p", "duration": [5, 5], "credits": [20]},
      "Hailuo Live2D": {"credits": [35]},
      "Pollo 1.5": {"duration": [5, 10], "credits": [10]},
      "Pollo Recast": {"resolution": "1080p", "mark": "40% 折扣"},
    },
    Image: {
      "Pollo 2.5": {"resolution": "1080p", "duration": [4, 15], "credits": [4]},
      "Vidu Q4 Preview": {"resolution": "4K", "duration": [3, 16], "credits": [6]},
      "Pollo 2.0": {"resolution": "1080p", "duration": [5, 10], "credits": [4]},
      "Gemini Omni 1.2 Flash Draft": {"resolution": "720p", "duration": [3, 15], "credits": [6]},
      "Seedance 2.5": {"resolution": "4K", "duration": [4, 30], "credits": [56, 33], "mark": "40% 折扣"},
      "MAGI-2": {"resolution": "1080p", "duration": [4, 30], "credits": [40, 24], "mark": "40% 折扣"},
      "Seedance 2.5 Flash": {"resolution": "720p", "duration": [4, 30], "credits": [36, 21], "mark": "40% 折扣"},
      "Seedance 2.5 Draft": {"resolution": "480p", "duration": [4, 30], "credits": [36]},
      "MiniMax H3": {"resolution": "2K", "duration": [4, 15], "credits": [20, 10], "mark": "50% 折扣"},
      "Wan 3.0": {"resolution": "1080p", "duration": [2, 30], "credits": [6]},
      "Wan 3.0 Prime": {"resolution": "1080p", "duration": [2, 30], "credits": [10]},
      "Kling 4.0": {"resolution": "4K", "duration": [3, 30], "credits": [30]},
      "Kling 4.0 Flash": {"resolution": "720p", "duration": [3, 20], "credits": [26]},
      "Wan 2.7": {"resolution": "1080p", "duration": [2, 15], "credits": [8, 4], "mark": "40% 折扣"},
      "MiniMax H3 Highspeed": {"resolution": "768p", "duration": [4, 15], "credits": [12]},
      "Wan 2.7 Lora": {"resolution": "1080p", "duration": [2, 15], "credits": [24, 14], "mark": "40% 折扣"},
      "Seedance 2.0": {"resolution": "4K", "duration": [4, 15], "credits": [40, 24], "mark": "40% 折扣"},
      "Seedance 2.0 Mini": {"resolution": "720p", "duration": [4, 15], "credits": [20, 12], "mark": "40% 折扣"},
      "Seedance 2.0 Fast": {"resolution": "720p", "duration": [4, 15], "credits": [24, 14], "mark": "40% 折扣"},
      "HappyHorse 1.1": {"resolution": "1080p", "duration": [3, 15], "credits": [24, 14], "mark": "40% 折扣"},
      "Gemini Omni 1.2 Flash": {"resolution": "4K", "duration": [3, 15], "credits": [6]},
      "Flux 3": {"resolution": "1080p", "duration": [5, 20], "credits": [120, 60], "mark": "50% 折扣"},
      "Grok Imagine Video 1.5": {"resolution": "1080p", "duration": [1, 15], "credits": [11]},
      "HappyHorse 1.0": {"resolution": "1080p", "duration": [3, 15], "credits": [18]},
      "Vidu Q3 Pro": {"resolution": "2K", "duration": [1, 16], "credits": [2]},
      "Wan 2.6": {"resolution": "1080p", "duration": [2, 15], "credits": [10, 6], "mark": "40% 折扣"},
      "Wan 2.6 Flash": {"resolution": "1080p", "duration": [2, 15], "credits": [1, 0], "mark": "40% 折扣"},
      "Wan 2.5": {"resolution": "1080p", "duration": [5, 10], "credits": [12]},
      "Kling 3.0": {"resolution": "4K", "duration": [3, 15], "credits": [6, 3], "mark": "40% 折扣"},
      "MiniMax H3 Max": {"resolution": "1080p", "duration": [5, 15], "credits": [10]},
      "Gemini Omni Flash": {"duration": [3, 10], "credits": [40]},
      "Veo 3.1": {"resolution": "4K", "duration": [4, 8], "credits": [60, 24], "mark": "60% 折扣"},
      "Vidu Q3 Turbo": {"resolution": "2K", "duration": [1, 16], "credits": [1]},
      "Veo 3.1 Fast": {"resolution": "4K", "duration": [4, 8], "credits": [30, 12], "mark": "60% 折扣"},
      "MiniMax H3 Lite": {"resolution": "768p", "duration": [4, 15], "credits": [8]},
      "MiniMax H3 Fast": {"resolution": "480p", "duration": [5, 15], "credits": [15]},
      "Veo 3.1 Lite": {"resolution": "1080p", "duration": [4, 8], "credits": [20, 8], "mark": "60% 折扣"},
      "Seedance 1.0 Pro Fast": {"resolution": "1080p", "duration": [2, 12], "credits": [1]},
      "Kling 3.0 Turbo": {"resolution": "1080p", "duration": [3, 15], "credits": [30]},
      "Pollo 3.0": {"resolution": "4K", "duration": [4, 15], "credits": [8]},
      "MiniMax H3 Max Turbo": {"resolution": "768p", "duration": [5, 15], "credits": [10]},
      "Kling V3 Omni": {"resolution": "4K", "duration": [3, 15], "credits": [18, 10], "mark": "40% 折扣"},
      "Hailuo 2.3 Fast": {"resolution": "1080p", "duration": [6, 10], "credits": [12]},
      "Kling 2.6": {"duration": [5, 10], "credits": [24]},
      "Kling O1": {"duration": [3, 10], "credits": [24]},
      "Vidu Q2 Turbo": {"resolution": "1080p", "duration": [1, 8], "credits": [1]},
      "Vidu Q2 Pro": {"resolution": "1080p", "duration": [1, 8], "credits": [4]},
      "Hailuo 2.3": {"resolution": "1080p", "duration": [6, 10], "credits": [20]},
      "Pixverse V6": {"resolution": "1080p", "duration": [1, 15], "credits": [1]},
      "Pixverse V5.5": {"resolution": "1080p", "duration": [5, 10], "credits": [10]},
      "Pixverse V5": {"resolution": "1080p", "duration": [5, 8], "credits": [5]},
      "Hailuo 02": {"resolution": "1080p", "duration": [6, 10], "credits": [5]},
      "Wan 2.2 Flash": {"resolution": "1080p", "duration": [5, 5], "credits": [4]},
      "Wan 2.2 Plus": {"resolution": "1080p", "duration": [5, 5], "credits": [5]},
      "Seedance 1.0 Pro": {"resolution": "1080p", "duration": [5, 10], "credits": [15]},
      "Kling 2.5 Turbo": {"duration": [5, 10], "credits": [16]},
      "Vidu Q1": {"resolution": "1080p", "duration": [5, 5], "credits": [25]},
      "Runway Gen-4 Turbo": {"resolution": "720p", "duration": [5, 10], "credits": [40]},
      "Midjourney": {"credits": [60]},
      "Pixverse V4.5": {"resolution": "1080p", "duration": [5, 8], "credits": [10]},
      "Pixverse V4": {"resolution": "1080p", "duration": [5, 8], "credits": [10]},
      "Pixverse V3.5": {"resolution": "1080p", "duration": [5, 8], "credits": [10]},
      "Vidu 2.0": {"resolution": "1080p", "duration": [4, 8], "credits": [10]},
      "Hailuo": {"credits": [35]},
      "Wan 2.1": {"resolution": "720p", "duration": [5, 5], "credits": [20]},
      "Hailuo Live2D": {"credits": [35]},
      "Pollo 1.6": {"resolution": "1080p", "duration": [5, 10], "credits": [5]},
      "Pollo 1.5": {"duration": [5, 10], "credits": [10]},
      "Pollo Recast": {"resolution": "1080p", "mark": "40% 折扣"},
    },
    Still: {
      "MiniMax H3 Image": {"resolution": "4K", "credits": [2]},
      "MiniMax H3 Image Highspeed": {"resolution": "4K", "credits": [3]},
      "Pollo Cinema 1.0": {"resolution": "4K", "credits": [1, 0], "mark": "40% 折扣"},
      "Pollo Image 2.0": {"resolution": "4K", "credits": [2]},
      "Pollo Image 1.6": {"credits": [4]},
      "GPT Image 2.6": {"resolution": "4K", "credits": [1]},
      "Seedream 5.5": {"resolution": "4K", "credits": [2]},
      "Seedream 5.0 Pro": {"resolution": "2K", "credits": [4, 2], "mark": "40% 折扣"},
      "GPT Image 2.5": {"resolution": "4K", "credits": [1]},
      "GPT Image 2": {"resolution": "4K", "credits": [1, 0], "mark": "40% 折扣"},
      "Nano Banana 2.1": {"resolution": "4K", "credits": [3]},
      "Nano Banana 2 Lite": {"credits": [4, 2], "mark": "40% 折扣"},
      "Midjourney V8.2": {"resolution": "2K", "credits": [7, 4], "mark": "40% 折扣"},
      "Qwen Image 3.0": {"resolution": "2K", "credits": [4, 2], "mark": "40% 折扣"},
      "Seedream 5.0 Lite": {"credits": [4, 2], "mark": "40% 折扣"},
      "Qwen Image 3.0 Pro": {"resolution": "2K", "credits": [5, 3], "mark": "40% 折扣"},
      "Flux 3 Image": {"resolution": "4K", "credits": [2]},
      "Seedream 5.0 Flash": {"resolution": "2K", "credits": [1]},
      "Nano Banana 2": {"resolution": "4K", "credits": [5, 3], "mark": "40% 折扣"},
      "Kling Image 4.0": {"resolution": "8K", "credits": [5]},
      "Grok Imagine": {"credits": [3]},
      "Kling Long Image 4.0": {"resolution": "2K", "credits": [18]},
      "Kling 3.0": {"credits": [2]},
      "Nano Banana Pro": {"resolution": "4K", "credits": [18, 10], "mark": "40% 折扣"},
      "Kling V3 Omni": {"resolution": "4K", "credits": [2]},
      "Midjourney V8.1": {"resolution": "2K", "credits": [7, 4], "mark": "40% 折扣"},
      "Kling O1 Image": {"credits": [4]},
      "Midjourney v7": {"credits": [6]},
      "Wan 2.7": {"credits": [2]},
      "Flux 2 Max": {"credits": [6]},
      "Flux Dev": {"credits": [2]},
      "Wan 2.2 Flash": {"credits": [1]},
      "Wan 2.2 Plus": {"credits": [2]},
      "Seedream 4.5": {"credits": [4]},
      "Wan 2.5": {"credits": [2]},
      "Flux Dev Lora": {"credits": [2]},
      "Flux Kontext Pro": {"credits": [12]},
      "Grok Imagine Image 2.0": {"resolution": "2K", "credits": [2]},
      "Flux Kontext Max": {"credits": [24]},
      "Kling O1": {"credits": [4]},
      "Seedream 4.0": {"credits": [3]},
      "Recraft v3": {"credits": [12]},
      "Ideogram v2 Turbo": {"credits": [15]},
      "Stable Diffusion 3": {"credits": [10]},
      "Wan 2.1": {"credits": [2]},
      "Flux Schnell": {"credits": [1]},
      "Flux 1.1 Pro": {"credits": [12]},
      "Flux 1.1 Pro Ultra": {"credits": [16]},
    },
    TextToSpeech: {
      "Seed Audio 1.5": {"credits": [0.4, null, "second"]},
      "Seed Audio 1.0": {"credits": [0.3, null, "second"]},
      "Eleven v4": {"credits": [10]},
      "Eleven v4 Turbo": {"credits": [5]},
      "Eleven v3": {"credits": [10]},
      "Speech 2.8 HD": {"credits": [10]},
    },
  };
  const providerAsset = {
    "Pollo AI": "logo-pollo-ai-color",
    "Pollo Recast": "logo-pollo-ai-color",
    "Pollo Cinema": "logo-pollo-ai-color",
    "Seedance": "logo-seaweed-color",
    "Seedream": "logo-seaweed-color",
    "Kling AI": "logo-kling-color",
    "Wan AI": "logo-tywx-color",
    "Hailuo AI": "logo-hailuo-color",
    "MiniMax": "logo-minimax-color",
    "Minimax": "logo-minimax-color",
    "Sand AI": "logo-magi-color",
    "Google": "logo-google-veo-color",
    "Nano Banana": "logo-gemini-color",
    "OpenAI": "logo-openai-color",
    "xAI": "logo-xai-color",
    "Vidu AI": "logo-vidu-color",
    "Pixverse": "logo-pixverse-color",
    "Pixverse AI": "logo-pixverse-color",
    "HappyHorse": "logo-happyhorse-color",
    "Midjourney": "logo-midjourney-color",
    "Flux AI": "logo-flux-color",
    "Ideogram": "logo-ideogram-color",
    "Recraft": "logo-recraft-color",
    "Stable Diffusion": "logo-stable-color",
    "Auto": "logo-pollo-ai-color",
    "Anthropic": "logo-claude-round",
    "DeepSeek": "logo-deepseek",
    "ElevenLabs": "logo-elevenlabs-color",
    "Runway": "logo-runway-color",
  };
  const assetNames = new Set(["logo-claude-round", "logo-deepseek", "logo-elevenlabs-color", "logo-flux-color", "logo-gemini-color", "logo-google-veo-color", "logo-hailuo-color", "logo-happyhorse-color", "logo-ideogram-color", "logo-kling-color", "logo-magi-color", "logo-midjourney-color", "logo-minimax-color", "logo-openai-color", "logo-pixverse-color", "logo-pollo-ai-color", "logo-recraft-color", "logo-runway-color", "logo-seaweed-color", "logo-stable-color", "logo-tywx-color", "logo-vidu-color", "logo-xai-color", "pol-api-voice", "pol-classification-character-voiceover", "pol-clock", "pol-credits", "pol-frames-to-video", "pol-hd", "pol-img-to-video", "pol-reference-to-video", "pol-sound", "pol-voice-clone"]);
  const videoRatios = ["16:9", "4:3", "1:1", "3:4", "9:16", "21:9"];
  const imageRatios = ["1:1", "16:9", "3:2", "2:3", "3:4", "4:3", "9:16", "4:5", "5:4"];
  const titles = {
    ratio: "长宽比", seconds: "视频长度", resolution: "分辨率", quality: "模式",
    count: "输出数量", sound: "配乐"
  };

  const choice = (values, initial = values[0], unavailable = []) => ({ values, initial, unavailable });
  const range = (min, max, initial, step = 1) => ({ min, max, initial, step });
  const sharing = { visibility: choice([true, false]), copyright: choice([false, true]) };
  const videoBase = {
    ratio: choice(videoRatios), seconds: range(4, 15, 4),
    resolution: choice(["480p", "720p", "1080p"], "720p"),
    count: choice([1, 2, 3, 4]), sound: choice([true, false]),
    ...sharing
  };
  const videoModelParams = {
    "Pollo 3.0": { resolution: choice(["480p", "720p", "1080p", "4K"], "720p", ["1080p", "4K"]), quality: choice(["标准模式", "Pro"]) },
    "Seedance 2.5": { resolution: choice(["480p", "720p", "1080p", "4K"], "720p"), seconds: range(4, 30, 4) },
    "Seedance 2.5 Flash": { resolution: choice(["480p", "720p"], "720p"), seconds: range(4, 30, 4) },
    "Seedance 2.5 Draft": { resolution: choice(["480p"]), seconds: range(4, 30, 4) },
    "Kling 4.0": { resolution: choice(["720p", "1080p", "4K"]), quality: choice(["标准模式", "Pro"]), seconds: range(3, 30, 5) },
    "MAGI-2": { resolution: choice(["480p", "720p", "1080p"], "720p"), seconds: range(4, 30, 4) },
    "Pollo Recast": { resolution: choice(["720p", "1080p"]) },
    "MiniMax H3": { resolution: choice(["720p", "1080p", "2K"]), seconds: range(4, 15, 4) },
    "MiniMax H3 Max": { resolution: choice(["720p", "1080p"]), seconds: range(5, 15, 5) },
    "Pixverse V5.6": { resolution: choice(["480p", "720p", "1080p"], "720p"), seconds: range(5, 8, 5) },
    "Pollo Cinema 1.0": { resolution: choice(["720p", "1080p", "4K"]), seconds: range(4, 30, 4) },
    "Veo 3.1": { ratio: choice(["16:9", "9:16"]), seconds: choice([4, 6, 8], 8), resolution: choice(["720p", "1080p", "4K"]) },
    "Veo 3.1 Fast": { ratio: choice(["16:9", "9:16"]), seconds: choice([4, 6, 8], 8), resolution: choice(["720p", "1080p"]) }
  };
  const imageBase = {
    ratio: choice(imageRatios), resolution: choice(["1K", "2K", "4K"]), count: choice([1, 2, 3, 4]),
    quality: choice(["快速", "标准", "高级版"], "标准"), ...sharing
  };
  const imageModelParams = {
    "Pollo Image 2.0": { resolution: choice(["1K", "2K", "4K"], "1K", ["2K", "4K"]) },
    "GPT Image 2.6": { ratio: choice(["1:1", "3:2", "2:3", "16:9", "9:16"]), quality: choice(["低", "中", "高"], "中") },
    "GPT Image 2.5": { ratio: choice(["1:1", "3:2", "2:3", "16:9", "9:16"]), quality: choice(["低", "中", "高"], "中") },
    "Kling Image 4.0": { resolution: choice(["1K", "2K", "4K", "8K"]) },
    "Kling Long Image 4.0": { resolution: choice(["1K", "2K"]) },
    "Seedream 5.0 Pro": { resolution: choice(["1K", "2K"]) },
    "Seedream 5.0 Flash": { resolution: choice(["1K", "2K"]) },
    "Midjourney V8.2": { resolution: choice(["1K", "2K"]), count: choice([1, 4]) }
  };

  const escape = value => String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
  const fallbackGlyph = () => "";
  const defaultModels = { video: "Pollo 3.0", image: "Pollo Image 2.0", agent: "Auto", audio: "Seed Audio 1.5" };

  function configuration(kind, model, type) {
    if (kind === "video") {
      const limits = catalogDetails[catalogMode(kind, type)]?.[model];
      const capability = limits?.duration;
      return {
        ...videoBase,
        ...(capability ? { seconds: range(capability[0], capability[1], capability[0]) } : {}),
        ...videoModelParams[model]
      };
    }
    if (kind === "image") return { ...imageBase, ...imageModelParams[model] };
    if (kind === "audio") return {
      seconds: range(10, 60, 30),
      count: choice([1, 2, 3, 4])
    };
    return {};
  }

  function normalize(kind, model, type, values = {}) {
    const normalized = Object.fromEntries(Object.entries(configuration(kind, model, type)).map(([name, field]) => {
      const raw = values?.[name];
      if (field.values) {
        const valid = field.values.find(value => raw !== undefined && String(value) === String(raw) && !field.unavailable.includes(value));
        return [name, valid ?? field.initial];
      }
      const candidate = Number(raw);
      if (raw === undefined || !Number.isFinite(candidate)) return [name, field.initial];
      const bounded = Math.max(field.min, Math.min(field.max, candidate));
      const rounded = field.min + Math.round((bounded - field.min) / field.step) * field.step;
      return [name, rounded];
    }));
    if (kind === "video" && /^\d+$/.test(String(values?.seed ?? ""))) normalized.seed = Math.min(2147483647, Number(values.seed));
    return normalized;
  }

  function catalogMode(kind, type) {
    if (kind === "image") return "Still";
    if (kind === "audio") return "TextToSpeech";
    if (type === "文本/图像生视频") return "Combined";
    if (type === "关键帧到视频") return "Image";
    return "Ref";
  }

  function pickerGroups(kind, type) {
    const base = modelGroups[kind] || [];
    if (kind === "agent") return base;
    const mode = catalogMode(kind, type);
    const brands = catalogBrands[mode];
    const alias = { "Pollo Cinema": "Pollo Cinema 1.0", Pixverse: "Pixverse AI", MiniMax: kind === "audio" ? "Minimax" : "MiniMax" };
    const names = new Set();
    const groups = base.map(([provider, fallback, description]) => {
      const brand = alias[provider] || provider;
      names.add(brand);
      return [provider, brands[brand] || fallback, description];
    });
    if (mode === "Ref" || mode === "Still") return groups;
    return groups.concat(Object.entries(brands).filter(([brand]) => !names.has(brand)).map(
      ([brand, models]) => [brand, models]
    ));
  }

  function menuIcon(name, fallback = "") {
    return assetNames.has(name)
      ? `<i class="model-svg" data-model-icon="${name}" aria-hidden="true"></i>`
      : fallback;
  }

  function modelBadge(provider, glyph) {
    const asset = providerAsset[provider];
    if (asset) return `<span class="model-badge" data-provider="${escape(provider)}">${menuIcon(asset)}</span>`;
    const icon = providerIcons[provider];
    if (!icon) return `<span class="model-badge" aria-hidden="true">${glyph("model", 16)}</span>`;
    const [label, color] = icon;
    return `<span class="model-badge" style="--provider-color:${color}" aria-hidden="true">${label}</span>`;
  }

  function modelMetadata(kind, type, model) {
    const mode = catalogMode(kind, type);
    const rule = catalogDetails[mode]?.[model];
    const saved = details[kind]?.[model];
    if (!rule || (saved && mode === "Ref")) return saved || [];
    const [original, discount, unit] = rule.credits || [];
    const durationRange = rule.duration ? `${rule.duration[0]}-${rule.duration[1]}s` : "";
    return [saved?.[0] || rule.mark, rule.resolution, durationRange, discount ?? original, discount ? original : undefined, unit];
  }

  function modelMetaIcon(name, text, cls = "") {
    return `<span class="model-stat ${cls}">${menuIcon(name)}${text}</span>`;
  }

  function modelRow(kind, type, model, provider, current, glyph, variant = false) {
    const active = model === current;
    const [tag, stat, duration, credits, original, unit] = modelMetadata(kind, type, model);
    const tier = kind === "agent" && stat;
    const chip = tag ? `<span class="model-tag ${tag.includes("折扣") ? "model-discount" : tag === "最新" ? "model-latest" : ""}">${escape(tag)}</span>` : "";
    const description = model === "Auto" ? "自动" : "";
    const hasMetadata = (!tier && stat) || duration || credits || description;
    return `<button class="menu-row model-choice" type="button" data-action="choose-model" data-value="${escape(model)}"
      data-model-search-row data-search-text="${escape(`${provider} ${model} ${tag ?? ""}`)}" aria-pressed="${active}">
      ${variant ? "" : modelBadge(provider, glyph)}
      <span class="model-choice-content">
        <span class="model-choice-heading"><span class="model-choice-name">${escape(model)}</span>${chip}${tier ? `<span class="model-tag model-tier">${escape(tier)}</span>` : ""}</span>
        ${hasMetadata ? `<span class="model-choice-details">${description ? `<span>${description}</span>` : ""}
          ${stat && !tier ? modelMetaIcon("pol-hd", escape(stat)) : ""}${duration ? modelMetaIcon("pol-clock", escape(duration)) : ""}
          ${credits ? modelMetaIcon("pol-credits", `${original ? `<del>${original}</del> ` : ""}${credits}${unit === "second" ? " / 秒" : "+ 额度"}`, "model-credits") : ""}</span>` : ""}
      </span>
      ${active ? `<span class="model-choice-check">${glyph("check", 15)}</span>` : ""}
    </button>`;
  }

  function providerGroup(kind, type, provider, names, description, current, glyph, index) {
    if (names.length === 1 && !description) return modelRow(kind, type, names[0], provider, current, glyph);
    return `<details class="model-provider" data-model-provider>
      <summary class="menu-row model-provider-name">
        ${modelBadge(provider, glyph)}
        <span class="model-choice-content">
          <span class="model-choice-heading"><span class="model-choice-name">${escape(provider)}</span></span>
          ${description ? `<span class="model-choice-details">${escape(description)}</span>` : ""}
        </span>
        ${glyph("right", 14)}
      </summary>
      <div class="model-variants" id="model-variants-${index}">${names.map(name => modelRow(kind, type, name, provider, current, glyph, true)).join("")}</div>
    </details>`;
  }

  function modelMenu(state, glyph) {
    const { kind, model, type } = state;
    const groups = pickerGroups(kind, type);
    const favorites = featured[kind] || [];
    const vendors = new Map(groups.flatMap(([provider, names]) => names.map(name => [name, provider])));
    const flat = !favorites.length;
    const list = kind === "agent" ? agentOrder : [...vendors.keys()];
    return `<div class="model-picker model-picker-${escape(kind)}">
      <div class="model-search-box">${glyph("search", 16)}<input class="menu-search model-search" type="search" data-model-search data-menu-search placeholder="搜索…" aria-label="搜索模型" autocomplete="off"></div>
      ${flat ? "" : `<section data-model-section aria-labelledby="featured-models"><h3 id="featured-models" class="menu-title">精选模型</h3>
        ${favorites.map(name => modelRow(kind, type, name, vendors.get(name), model, glyph)).join("")}</section>`}
      <section data-model-section ${flat ? 'aria-label="模型"' : 'aria-labelledby="all-models"'}>
        ${flat ? list.map(name => modelRow(kind, type, name, vendors.get(name), model, glyph)).join("") : `<h3 id="all-models" class="menu-title">所有模型</h3>
          ${groups.map(([provider, names, description], index) => providerGroup(kind, type, provider, names, description, model, glyph, index)).join("")}`}
      </section>
      <p class="model-empty" data-model-empty hidden role="status">未找到匹配的模型</p>
    </div>`;
  }

  function typeMenu(state, glyph) {
    const { kind, type } = state;
    const types = kind === "audio" ? videoModes : modeNames[kind] || [];
    return `<div class="model-mode-picker">${types.map((name, index) => {
      const active = name === type;
      const symbol = kind === "image" ? glyph("image", 18) : menuIcon(modeIcons[index], glyph("video", 18));
      return `<button class="menu-row model-choice" type="button" data-action="choose-type" data-value="${escape(name)}" aria-pressed="${active}">
        ${symbol}<span class="model-choice-name">${escape(name)}</span>${name === "Pollo Cinema" ? '<span class="model-tag model-latest">最新</span>' : ""}${active ? `<span class="model-choice-check">${glyph("check", 14)}</span>` : ""}
      </button>`;
    }).join("")}</div>`;
  }

  function ratioShape(value) {
    if (!value.includes(":")) return "";
    const [width, height] = value.split(":").map(Number);
    const scale = 20 / Math.max(width, height);
    return `<i class="ratio-preview" aria-hidden="true" style="--ratio-w:${Math.round(width * scale)}px;--ratio-h:${Math.round(height * scale)}px"></i>`;
  }

  function optionLabel(name, value) {
    if (name === "seconds") return `${value}s`;
    if (name === "sound") return value ? "开启" : "关闭";
    return value;
  }

  function renderOptions(name, field, current) {
    return `<div class="option-row model-options model-options-${name}">${field.values.map(value => {
      const disabled = field.unavailable.includes(value);
      return `<button class="option" type="button" data-action="choose-param" data-param="${name}" data-value="${escape(value)}"
        aria-pressed="${value === current}" ${disabled ? "disabled" : ""}>${name === "ratio" ? ratioShape(value) : ""}${escape(optionLabel(name, value))}</button>`;
    }).join("")}</div>`;
  }

  function renderField(name, field, current) {
    if (!field) return "";
    const slider = field.values ? "" :
      `<div class="model-slider">
        <input type="range" id="param-seconds" aria-label="时长" min="${field.min}" max="${field.max}" step="${field.step}" value="${current}">
        <output id="seconds-value" for="param-seconds">${current}s</output>
      </div>`;
    return `<fieldset class="model-field"><legend>${titles[name]}</legend>
      ${field.values ? renderOptions(name, field, current) : slider}
    </fieldset>`;
  }

  function settingSwitch(key, label, description, checked) {
    return `<div class="model-setting"><div class="model-setting-copy"><span>${label}</span><small title="${escape(description)}">${description}</small></div>
      <button class="model-setting-switch" type="button" role="switch" data-model-setting data-action="choose-param"
        aria-label="${label}" aria-checked="${checked}" data-param="${key}" data-value="${checked}"><i></i></button></div>`;
  }

  function advancedExtras(kind, values) {
    if (!["image", "video"].includes(kind)) return "";
    const variant = kind === "image" ? "图像" : "视频";
    const seed = kind === "video" ? `<label class="model-setting model-seed">
      种子值<input type="number" min="0" max="2147483647" step="1" id="model-seed" aria-label="种子值" placeholder="随机" value="${escape(values.seed)}">
    </label>` : "";
    return seed +
      settingSwitch("visibility", "公开可见性", `启用此选项后，生成的${variant}可能会被Pollo AI选中，并发布到“探索”信息流中。`, values.visibility) +
      settingSwitch("copyright", "版权保护", "启用此功能后，您可以向社区隐藏您上传的图片和提示。", values.copyright);
  }

  function configMenu(name, state) {
    const { kind, model, type, params, audio } = state;
    const config = configuration(kind, model, type);
    const current = normalize(kind, model, type, { ...params, sound: audio ?? params?.sound });
    const keys = {
      params: kind === "image" ? ["ratio", "resolution", "quality", "count"] : ["ratio", "seconds", "resolution", "quality", "count"],
      advanced: [],
      audio: ["sound"]
    }[name];
    const fields = keys.map(key => renderField(key, config[key], current[key])).join("") +
      (name === "advanced" ? advancedExtras(kind, current) : "");
    if (!fields) return null;
    return `<div class="menu-body model-config model-config-${escape(kind)} model-config-${name}">${fields}</div>`;
  }

  function menu(name, state, glyph = fallbackGlyph) {
    if (name === "model") return modelMenu(state, glyph);
    if (name === "type") return typeMenu(state, glyph);
    if (["params", "advanced", "audio"].includes(name)) return configMenu(name, state);
    return null;
  }

  function bind(root) {
    for (const toggle of root.querySelectorAll("[data-model-setting]")) {
      toggle.addEventListener("click", () => {
        const next = String(toggle.getAttribute("aria-checked") !== "true");
        toggle.setAttribute("aria-checked", next);
        toggle.dataset.value = next;
      });
    }
    const picker = root.querySelector(".model-picker");
    const input = picker?.querySelector("[data-model-search]");
    if (!input) return;
    const sections = [...picker.querySelectorAll("[data-model-section]")];
    const groups = [...picker.querySelectorAll("[data-model-provider]")];
    const rows = [...picker.querySelectorAll("[data-model-search-row]")];
    const initiallyOpen = new Map(groups.map(group => [group, group.open]));
    const empty = picker.querySelector("[data-model-empty]");
    const prepare = value => value.normalize("NFKC").toLowerCase().trim().replace(/\s+/g, " ");

    input.addEventListener("input", event => {
      event.stopPropagation();
      const words = prepare(input.value).split(" ").filter(Boolean);
      for (const row of rows) {
        const searchable = prepare(row.dataset.searchText);
        row.hidden = words.some(word => !searchable.includes(word));
      }
      for (const group of groups) {
        group.hidden = !group.querySelector("[data-model-search-row]:not([hidden])");
        group.open = words.length ? !group.hidden : initiallyOpen.get(group);
      }
      for (const section of sections) {
        section.hidden = !section.querySelector("[data-model-search-row]:not([hidden])");
      }
      empty.hidden = sections.some(section => !section.hidden);
    });

    picker.addEventListener("keydown", event => {
      if (event.key !== "ArrowDown" || event.target !== input) return;
      const first = rows.find(row => row.getClientRects().length);
      if (!first) return;
      event.preventDefault();
      first.focus();
    });
  }

  window.polloModels = Object.freeze({
    menu, bind, configuration, normalize, defaultModels, modeNames, kindForType
  });
})();
