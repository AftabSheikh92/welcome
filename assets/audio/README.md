# Optional Custom Female Voice Asset

By default, this website uses the browser's built-in **Web Speech API (`SpeechSynthesis`)** with smart female voice selection, requiring zero external files or paid APIs.

If you would like to use a pre-generated studio-quality female voiceover instead:

1. Generate an MP3/WAV/OGG file speaking the exact introduction script from `js/config.js` (for example, using a free open-source TTS model like Kokoro, Piper, or Edge TTS).
2. Save it in this folder as `assets/audio/intro.mp3`.
3. Open `js/config.js` and set:
   ```js
   USE_CUSTOM_AUDIO: true,
   ```

The audio player and real-time frequency sound-wave visualizer will automatically use your custom audio file, and fall back gracefully to the Web Speech API if the file cannot be loaded.
