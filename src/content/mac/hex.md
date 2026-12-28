---
title: "Hex: local voice dictation for Mac, Windows, and Linux"
publishedDate: 2026-12-28
logo: "/images/mac/hex-logo.png"
uiImage: "/images/mac/hex-ui.png"
description: "MIT dictation app in Rust (12,194 GitHub stars) that transcribes on your device with Parakeet, Whisper, or Qwen3-ASR models. Hold a key, speak, and Hex pastes at the cursor. No account, no network after the first model download."
keyFeatures: [
  "On-device transcription with Parakeet, Whisper, Qwen3-ASR, and more models",
  "Hold a key to dictate. Text lands at the cursor in any app",
  "Output steps clean up text per app, including your own scripts",
  "Searchable dictation history kept 7 days by default",
  "Meetings record locally with no bot in the call",
  "CLI transcription and a read-only MCP server for coding agents"
]
category: "AI"
pricing: "Free"
alternativeTo: "Wispr Flow"
checkItUrl: "https://anoma.ly/hex"
---

[Hex](https://anoma.ly/hex) (12,194 GitHub stars, MIT) dictates into any app with models that run on your machine. Hold Option on a Mac, speak, and let go. The text pastes where your cursor sits. The first run downloads one speech model. After that, dictation needs no network.

## How does Hex compare to Wispr Flow?

Wispr Flow sends audio to a cloud service and returns cleaned text. Hex transcribes on the device and keeps audio and history local. You trade the cloud polish for offline work, a model picker, and an MIT license you can read at [github.com/anomalyco/hex](https://github.com/anomalyco/hex).

## Pick a model for the language you speak

English systems start on Parakeet Unified English. It writes while you talk, so the text waits ready when you release the key. The picker adds more engines. Parakeet v3 covers 25 European languages and detects the spoken one. Whisper large-v3-turbo covers almost any language. Qwen3-ASR 0.6B handles Chinese and 29 more languages. Cohere Transcribe 2 targets the fewest wrong words across 14 languages. You can also add a GGUF model file of your own.

Vocabulary sits in one list of names Hex must know. Whisper and Qwen3-ASR read that list during transcription. Parakeet models read it with Labs Vocabulary help switched on. The optional OpenCode rewrite step reads it too.

## Shape the text before it lands

Output runs each dictation through steps you choose. Word replacements fix the names your models garble. Built-in cleanups strip filler. Your own scripts rewrite the text your way. An optional OpenCode pass rewrites with a model. Steps can differ per app or per website, so email gets one voice and code comments get another.

History keeps dictations searchable for 7 days by default. Option-Shift-V pastes the last dictation again (Ctrl-Alt-V on Windows and Linux). Set Shortcut mode to Tap if you prefer one press to start and one to stop.

## Record meetings and let agents read them

Meetings records your microphone and system audio, then writes the transcript on the machine. No bot joins the call. Turn it on in settings, since recording stays off by default.

The terminal covers the same ground. `hex transcribe meeting.m4a` prints a transcript with the app closed. It reads WAV, AIFF, CAF, FLAC, MP3, AAC, Ogg, WebM, MKV, and MP4 files. A built-in MCP server serves recorded meetings read-only over stdio. Tools include `list_meetings`, `search_transcripts` with BM25 ranking, `get_transcript`, `get_meeting_notes`, and `get_chapters`. Your coding agent reads the files. No API key travels anywhere.

Labs hold the extras. Annotate records your screen while you draw and talk. Screenshots capture an area or a window with markup tools. Both stay experimental behind the Labs switch.

## What it costs and where it falls short

Hex is free and open source under MIT. Install it with Homebrew:

```sh
brew install --cask anomalyco/tap/hex
```

The Mac build targets Apple silicon on macOS 15 or later. The first run downloads a model sized for your machine, so the first launch wants network and patience. Screenshot capture, Annotate, and screen recording live in Labs, which marks them experimental. Anomaly takes bug reports through GitHub issues and takes no pull requests.

## Who should install Hex

Install Hex if you dictate all day and refuse a cloud subscription for it. One hold-and-speak loop, a local model per language, and meeting transcripts your agent can search beat a monthly bill and an upload queue.
