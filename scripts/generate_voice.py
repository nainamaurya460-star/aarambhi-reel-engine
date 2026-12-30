import asyncio
import edge_tts
import json
import os
from mutagen.mp3 import MP3

SCENES = [
    {
        "id": "hook",
        "voiceText": "जब आप ब्राउज़र में google.com टाइप करके Enter दबाते हैं... तो अगले 50 मिलीसेकंड में क्या होता है?",
    },
    {
        "id": "reveal",
        "voiceText": "इंटरनेट कोई जादू नहीं, बल्कि एक ग्लोबल नेटवर्क है। आपका फोन यानी Client एक रिक्वेस्ट भेजता है, और हज़ारों किलोमीटर दूर रखा Server उसका जवाब देता है।",
    },
    {
        "id": "analogy",
        "voiceText": "इसे अपने फोन के Contacts ऐप की तरह समझो। google.com एक नाम है। DNS इंटरनेट की फोनबुक है, जो उस नाम का असली नंबर यानी IP Address ढूँढकर निकालती है।",
    },
    {
        "id": "example",
        "voiceText": "जैसे ही IP मिलता है, आपकी रिक्वेस्ट समंदर के नीचे बिछी फाइबर केबल्स से होती हुई सर्वर तक पहुँचती है। सर्वर वेबसाइट को छोटे-छोटे Data Packets में तोड़कर वापस भेजता है, और आपका ब्राउज़र उन्हें जोड़कर पेज दिखा देता है।",
    },
    {
        "id": "summary",
        "voiceText": "सिंपल बात है: इंटरनेट मतलब केबल्स, DNS और डेटा पैकेट्स। कमेंट में INTERNET लिखो अगर यह कॉन्सेप्ट क्लियर हो गया!",
    },
    {
        "id": "outro",
        "voiceText": "डे 2 कंप्लीट! कल डे 3 में देखेंगे: API क्या होती है? Follow the aarambhi for more updates!",
    },
]

VOICE = "hi-IN-SwaraNeural"
RATE = "+6%"
OUTPUT_DIR = "public/audio/day2"
MANIFEST_PATH = os.path.join(OUTPUT_DIR, "manifest.json")

async def generate_voiceover():
    if not os.path.exists(OUTPUT_DIR):
        os.makedirs(OUTPUT_DIR)

    manifest = {}

    for scene in SCENES:
        scene_id = scene["id"]
        text = scene["voiceText"]
        output_file = os.path.join(OUTPUT_DIR, f"{scene_id}.mp3")

        print(f"Generating voice for {scene_id} (Day 2)...")
        communicate = edge_tts.Communicate(text, VOICE, rate=RATE)
        await communicate.save(output_file)

        audio = MP3(output_file)
        duration = audio.info.length
        manifest[scene_id] = round(duration, 3)
        print(f"Done: {scene_id}.mp3 ({manifest[scene_id]}s)")

    with open(MANIFEST_PATH, "w") as f:
        json.dump(manifest, f, indent=2)

    print(f"\nManifest saved to {MANIFEST_PATH}")

if __name__ == "__main__":
    asyncio.run(generate_voiceover())
