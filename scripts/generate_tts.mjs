import axios from 'axios';
import fs from 'fs';
import dotenv from 'dotenv';
import path from 'path';

dotenv.config();

const API_KEY = process.env.INWORLD_API_KEY;
const OUTPUT_DIR = process.argv[2] || './public';
const TEXT = process.argv[3];

if (!TEXT) {
  console.error('Usage: node generate_tts.mjs <output_dir> "<text>"');
  process.exit(1);
}

const VOICE_ID = 'default-t-qflcu7i5vv5g1yu47ktg__dr';
const MODEL_ID = 'inworld-tts-1.5-max';

async function generateTTS() {
  if (!fs.existsSync(OUTPUT_DIR)) {
    fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  }

  try {
    console.log('Generating TTS...');
    const response = await axios.post(
      'https://api.inworld.ai/tts/v1/voice',
      {
        text: TEXT,
        voiceId: VOICE_ID,
        modelId: MODEL_ID,
        timestampType: 'WORD',
        audioConfig: {
          speakingRate: 1,
        },
        temperature: 1,
      },
      {
        headers: {
          Authorization: `Basic ${API_KEY}`,
          'Content-Type': 'application/json',
        },
      }
    );

    const { audioContent, timestampInfo } = response.data;

    fs.writeFileSync(path.join(OUTPUT_DIR, 'voiceover.mp3'), Buffer.from(audioContent, 'base64'));
    fs.writeFileSync(path.join(OUTPUT_DIR, 'timestamps.json'), JSON.stringify(timestampInfo, null, 2));
    
    console.log(`Success: Audio and timestamps saved to ${OUTPUT_DIR}`);
  } catch (error) {
    console.error('Error:', error.response?.data || error.message);
    process.exit(1);
  }
}

generateTTS();
